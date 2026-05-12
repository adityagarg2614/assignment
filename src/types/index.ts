export type Category = "all" | "shayari" | "joke" | "birthday" | "festival" | "updesh" | "anniversary";

export interface OverlayConfig {
  namePosition: { x: number; y: number };
  avatarPosition: { x: number; y: number };
  avatarSize: number;
  fontFamily: string;
  fontSize: number;
  fontColor: string;
}

export interface ITemplate {
  _id: string;
  title: string;
  category: Category;
  backgroundURL: string;
  isPremium: boolean;
  isTrending: boolean;
  overlayConfig: OverlayConfig;
}

export interface IUser {
  clerkId: string;
  displayName: string;
  photoURL: string;
  isPremium: boolean;
  createdAt: Date;
}
