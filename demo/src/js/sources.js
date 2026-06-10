const sources = {
  mux: {
    type: 'video',
    title: 'RedxPlyr HLS channel',
    ratio: '16:9',
    hlsSource: 'https://stream.mux.com/lyrKpPcGfqyzeI00jZAfW6MvP6GNPrkML.m3u8',
    poster: 'media/redxplyr-cover.svg',
    previewThumbnails: {
      enabled: true,
      src: 'https://image.mux.com/lyrKpPcGfqyzeI00jZAfW6MvP6GNPrkML/storyboard.vtt',
    },
  },
  video: {
    type: 'video',
    title: 'Flower macro study',
    ratio: '16:9',
    sources: [
      {
        src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm',
        type: 'video/webm',
        size: 720,
      },
      {
        src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
        type: 'video/mp4',
        size: 720,
      },
    ],
    poster: 'media/redxplyr-cover.svg',
    tracks: [
      {
        kind: 'captions',
        label: 'English',
        srclang: 'en',
        src: 'media/redxplyr-demo.en.vtt',
        default: true,
      },
    ],
    previewThumbnails: {
      enabled: false,
      src: [],
    },
    mediaMetadata: {
      title: 'Flower macro study',
      album: 'RedxPlyr demo',
      artist: 'MDN interactive examples',
      artwork: [
        {
          src: 'media/redxplyr-cover.svg',
          type: 'image/svg+xml',
        },
      ],
    },
    markers: {
      enabled: true,
      points: [
        {
          time: 1,
          label: 'Open',
        },
        {
          time: 3,
          label: 'Bloom',
        },
        {
          time: 5,
          label: '<strong>Loop</strong> ready',
        },
      ],
    },
  },
  audio: {
    type: 'audio',
    title: 'T-Rex roar sample',
    sources: [
      {
        src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3',
        type: 'audio/mpeg',
      },
    ],
  },
  youtube: {
    type: 'video',
    ratio: '16:9',
    sources: [
      {
        src: 'https://youtube.com/watch?v=aqz-KE-bpKQ',
        provider: 'youtube',
      },
    ],
    mediaMetadata: {
      title: 'Big Buck Bunny',
      album: 'Open movie sample',
      artist: 'Blender Foundation',
      artwork: [
        {
          src: 'media/redxplyr-cover.svg',
          type: 'image/svg+xml',
        },
      ],
    },
  },
  vimeo: {
    type: 'video',
    ratio: '16:9',
    sources: [
      {
        src: 'https://vimeo.com/1084537',
        provider: 'vimeo',
      },
    ],
  },
};

export default sources;
