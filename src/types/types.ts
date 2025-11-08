export type Anime = {
  mal_id: number;
  title: string;
  title_english?: string;
  title_japanese?: string;
  rating: string;
  images: {
    jpg: {
      image_url: string;
      large_image_url?: string;
    };
  };
  type?: string;
  episodes?: number;
  status?: string;
  duration?: string;
  score?: number;
  rank?: number;
  synopsis?: string;
  year?: number;
  members?: number;
  favorites?: number;
  source?: string;
  season?: string;
  studios?: { mal_id: number; name: string; url: string }[];
  genres?: { mal_id: number; name: string; url: string }[];
  themes?: { mal_id: number; name: string; url: string }[];
  demographics?: { mal_id: number; name: string; url: string }[];
  trailer?: {
    youtube_id: string | null;
    url: string | null;
    embed_url: string | null;
    images: {
      image_url: string | null;
      small_image_url: string | null;
      medium_image_url: string | null;
      large_image_url: string | null;
      maximum_image_url: string | null;
    };
  };
};


export type AnimeDetailResponse = {
  data: Anime;
};

export type AnimeListItem = {
  mal_id: number;
  title: string;
  score?: number;
  synopsis?: string;
  type?: string;
  year?: number;
  images: {
    jpg: {
      image_url: string;
    };
  };
};

export type PaginationInfo = {
  last_visible_page: number;
  has_next_page: boolean;
  current_page?: number;
  items?: {
    count?: number;
    total?: number;
    per_page?: number;
  };
};

export type AnimeListResponse = {
  data: AnimeListItem[];
  pagination: PaginationInfo;
};
