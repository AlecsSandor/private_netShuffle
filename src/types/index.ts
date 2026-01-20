import { IconNames } from "@components/SvgIcon";

export interface SidenavLinkData {
  title: string;
  path: string;
  icon: IconNames;
  id?: string;
  isBottomLink?: boolean;
}

export type FeedContentType =
  | "image"
  | "imageCarousel"
  | "textCarousel"
  | "largeTitle"
  | "mediumTitle"
  | "caption";

export interface FeedContentBlock {
  type: FeedContentType;
  data: any;
}

export interface SiteType {
  favicon: string;
  homepage: string;
}

export interface FeedItem {
  id: string;
  username: string;
  avatar: string;
  site: SiteType;
  date_created: string;
  content: FeedContentBlock[];

  //  _id: string;
  // username: string;
  // avatar?: string;
  // site: SiteType;
  // date_created: string;
  // content: FeedContentBlock[];
}