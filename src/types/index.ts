// PLAYLIST RESPONSE

export type PlaylistResponse = {
  kind: string;
  etag: string;
  pageInfo: {
    totalResults: number;
    resultsPerPage: number;
  };
  items: PlaylistItem[];
};

export type PlaylistItem = {
  kind: string;
  etag: string;
  id: string;

  snippet: {
    publishedAt: string;
    channelId: string;
    title: string;
    description: string;
    channelTitle: string;

    thumbnails: {
      default?: Thumbnail;
      medium?: Thumbnail;
      high?: Thumbnail;
      standard?: Thumbnail;
      maxres?: Thumbnail;
    };
  };

  contentDetails: {
    itemCount: number;
  };
};

// PLAYLIST ITEMS RESPONSE

export type PlaylistItemsResponse = {
  kind: string;
  etag: string;
  nextPageToken?: string;

  pageInfo: {
    totalResults: number;
    resultsPerPage: number;
  };

  items: PlaylistVideoItem[];
};

export type PlaylistVideoItem = {
  kind: string;
  etag: string;
  id: string;

  snippet: {
    publishedAt: string;
    channelId: string;
    title: string;
    description: string;
    channelTitle: string;

    playlistId: string;
    position: number;

    resourceId: {
      kind: string;
      videoId: string;
    };

    thumbnails: {
      default?: Thumbnail;
      medium?: Thumbnail;
      high?: Thumbnail;
      standard?: Thumbnail;
      maxres?: Thumbnail;
    };

    videoOwnerChannelTitle?: string;
    videoOwnerChannelId?: string;
  };
};

export interface VideosDurationResponse {
  items: {
    id: string;
    contentDetails: {
      duration: string; // comes as ISO 8601 e.g. "PT4M13S"
    };
  }[];
}

// SHARED

export type Thumbnail = {
  url: string;
  width: number;
  height: number;
};
