import type { NavGroup, NavItem } from "@/types";

/** Narrows a navigation entry to one that opens a list of links. */
export const isNavGroup = (item: NavItem): item is NavGroup => "links" in item;
