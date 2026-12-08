// Diagnostic only: no manga sites, accounts, storage writes, or startup tasks.
class CoverDiagnostic extends ComicSource {
  name = "封面加载诊断";
  key = "cover_diagnostic";
  version = "1.0.1";
  minAppVersion = "1.19.0";
  url = "https://raw.githubusercontent.com/huangjun7hb/venera-next-sources/main/sources/cover_diagnostic.js";

  samples = [
    { id: "github", title: "测试 A：GitHub", cover: "https://raw.githubusercontent.com/CyrilPeng/Venera-Next/v1.19.0/assets/app_icon.png" },
    { id: "cdn", title: "测试 B：CDN", cover: "https://cdn.jsdelivr.net/gh/CyrilPeng/Venera-Next@v1.19.0/assets/app_icon.png" }
  ];

  explore = [{
    title: "封面加载诊断",
    type: "singlePageWithMultiPart",
    load: async () => {
      console.log("[CoverDiagnostic] list returned " + Date.now());
      return { "两个测试封面": this.samples.map(sample => new Comic({
        ...sample, subTitle: "本地固定数据", tags: [], description: "仅测试官方应用图标加载"
      })) };
    }
  }];

  search = {
    load: async (keyword, options, page) => {
      console.log("[CoverDiagnostic] search returned " + Date.now());
      return {
        comics: (page || 1) === 1 && String(keyword).trim() === '封面诊断' ? this.samples.map(sample => new Comic({
          ...sample, subTitle: "本地固定数据", tags: [], description: "仅测试官方应用图标加载"
        })) : [],
        maxPage: 1
      };
    }
  };

  comic = {
    loadInfo: async (id) => {
      const sample = this.samples.find(x => x.id === id);
      if (!sample) throw Error("Unknown diagnostic ID");
      console.log("[CoverDiagnostic] detail returned " + id + " " + Date.now());
      return new ComicDetails({
        title: sample.title, subTitle: "详情无需网络请求", cover: sample.cover,
        description: "如果详情仍然卡顿，说明问题不在漫画站详情接口。",
        tags: {}, chapters: {"1": "测试图片"}, url: sample.cover
      });
    },
    loadEp: async (id) => {
      const sample = this.samples.find(x => x.id === id);
      if (!sample) throw Error("Unknown diagnostic ID");
      return {images: [sample.cover]};
    }
  };
}
