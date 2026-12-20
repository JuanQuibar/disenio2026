const apiKey = process.env.NEXT_PUBLIC_PEXELS_API_KEY;

type PexelsVideoFile = {
  link: string;
  quality: string;
  file_type: string;
  width: number;
  height: number;
};

type PexelsVideo = {
  user: {
    name: string;
    url: string;
  };
  video_files: PexelsVideoFile[];
};

type PexelsVideoResponse = {
  videos: PexelsVideo[];
};

export async function fetchPexelsVideoById(
  videoId: number
): Promise<string[]> {
  if (!apiKey) {
    console.error("API Key de Pexels no está definida; se omite el video.");
    return [];
  }

  const url = `https://api.pexels.com/videos/videos/${videoId}`;

  try {
    const res = await fetch(url, {
      headers: {
        Authorization: apiKey,
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error(
        `Error al obtener el video ${videoId} de Pexels: ${res.status} ${res.statusText}`
      );
      return [];
    }

    const data: PexelsVideo = await res.json();
    const landscapeMp4Files = data.video_files.filter(
      (file) => file.file_type === "video/mp4" && file.width > file.height
    );

    if (landscapeMp4Files.length === 0) {
      console.error(
        `El video ${videoId} de Pexels no tiene una variante MP4 horizontal.`
      );
      return [];
    }

    const preferredFile =
      landscapeMp4Files.find(
        (file) => file.width === 1280 && file.height === 720
      ) ??
      [...landscapeMp4Files].sort(
        (a, b) => Math.abs(a.width - 1280) - Math.abs(b.width - 1280)
      )[0];

    return preferredFile ? [preferredFile.link] : [];
  } catch (error) {
    console.error(`Error fetching Pexels video ${videoId}:`, error);
    return [];
  }
}

export async function fetchVideosPaisaje(): Promise<string[]> {
  if (!apiKey) {
    console.error("API Key de Pexels no está definida; se omiten los videos.");
    return [];
  }

  // Usamos una página fija para mantener el contenido consistente en la maqueta
  const randomPage = 1;
  const query = "people";
  const url = `https://api.pexels.com/videos/search?query=${query}&orientation=landscape&per_page=10&page=${randomPage}`;

  try {
    const res = await fetch(url, {
      headers: {
        Authorization: apiKey,
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error(
        `Error al obtener videos paisaje de Pexels: ${res.status} ${res.statusText}`
      );
      return [];
    }

    const data: PexelsVideoResponse = await res.json();

    const videoLinks = data.videos.flatMap((video) => {
      const mp4Files = video.video_files.filter(
        (f) => f.file_type === "video/mp4"
      );

      if (mp4Files.length === 0) {
        return [];
      }

      // Preferir HD (1280-1920px width)
      const hdFile = mp4Files.find((f) => f.width >= 1280 && f.width <= 1920);
      if (hdFile) {
        return [hdFile.link];
      }

      mp4Files.sort((a, b) => b.width - a.width);
      return [mp4Files[0].link];
    });

    return videoLinks;
  } catch (error) {
    console.error("Error fetching landscape videos from Pexels:", error);
    return [];
  }
}
