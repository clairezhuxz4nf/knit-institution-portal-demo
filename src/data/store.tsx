import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from "react";
import { campaigns as sampleCampaigns, contributors, places, stories as sampleStories } from "./sample";
import type { Campaign, Contributor, Place, ReviewStatus, Story, Theme } from "./types";

// Portal state for the demo: the sample data plus the changes made in this
// browser (review actions, tags, new campaigns), kept in localStorage so a
// demo survives a reload. "Reset sample data" puts it back.

interface State {
  stories: Story[];
  campaigns: Campaign[];
}

type Action =
  | { type: "review"; storyID: string; review: ReviewStatus }
  | { type: "themes"; storyID: string; themes: Theme[] }
  | { type: "addCampaign"; campaign: Campaign }
  | { type: "reset" };

const STORAGE_KEY = "knit-portal-demo-v1";

// A contributor's private stories never reach the organization.
const initialState = (): State => ({
  stories: sampleStories.filter((story) => story.sharing !== "private"),
  campaigns: sampleCampaigns,
});

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "review":
      return { ...state, stories: state.stories.map((s) => (s.id === action.storyID ? { ...s, review: action.review } : s)) };
    case "themes":
      return { ...state, stories: state.stories.map((s) => (s.id === action.storyID ? { ...s, themes: action.themes } : s)) };
    case "addCampaign":
      return { ...state, campaigns: [action.campaign, ...state.campaigns] };
    case "reset":
      return initialState();
  }
}

function load(): State {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as State;
      if (Array.isArray(parsed.stories) && Array.isArray(parsed.campaigns)) {
        // Keep this browser's review and tag changes, but take the story
        // content (text, photo) from the current sample data, so an update
        // to the demo shows up without a reset.
        const savedByID = new Map(parsed.stories.map((s) => [s.id, s]));
        const stories = initialState().stories.map((story) => {
          const saved = savedByID.get(story.id);
          return saved ? { ...story, review: saved.review, themes: saved.themes } : story;
        });
        return { stories, campaigns: parsed.campaigns };
      }
    }
  } catch {
    // Private window or blocked storage: start from the sample data.
  }
  return initialState();
}

interface PortalContext extends State {
  dispatch: (action: Action) => void;
  place: (id: string) => Place;
  contributor: (id: string) => Contributor;
  campaign: (id: string) => Campaign | undefined;
  places: Place[];
  contributors: Contributor[];
}

const Context = createContext<PortalContext | null>(null);

export function PortalProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Not saved; the demo still works until reload.
    }
  }, [state]);
  const value = useMemo<PortalContext>(() => {
    const placeByID = new Map(places.map((p) => [p.id, p]));
    const contributorByID = new Map(contributors.map((c) => [c.id, c]));
    return {
      ...state,
      dispatch,
      places,
      contributors,
      place: (id) => placeByID.get(id) ?? places[0],
      contributor: (id) => contributorByID.get(id) ?? contributors[0],
      campaign: (id) => state.campaigns.find((c) => c.id === id),
    };
  }, [state]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function usePortal(): PortalContext {
  const value = useContext(Context);
  if (!value) throw new Error("usePortal outside PortalProvider");
  return value;
}
