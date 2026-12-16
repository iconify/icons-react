import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.btxhbfbhi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m40.13 40.429l-.797-3.02c1.184-.206 2.737-2.319 1.475-4.93c.294-2.433.366-3.825-.267-3.964c-.926-.204-1.523.854-2.293 1.74c-1.08-.295-1.798-.388-3.164-.314c-1.165-1.83-1.7-2.331-2.416-2.055c-.804.312-.67 2.192-.724 3.432c-1.414 1.935-1.658 5.44 1.619 6.163c-.132 1.082-.67 2.948.24 2.948z");
}

.latljbvud {
  fill: currentColor;
  d: path("M38.46 34.503a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0m-4.346-.362a.75.75 0 1 1-1.5 0a.75.75 0 0 1 1.5 0");
}

.x4x4rcc3a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.474 17.881c-.15 4.91 3.882 9.188 7.92 9.087c-1.846-2.792-2.1-6.301-1.665-9.57c1.472 3.78 4.642 7.363 8.55 8.217c.939 6.057-2.483 10.368-8.574 10.368s-9.872-3.791-9.298-9.91c.27-2.895 1.087-5.509 3.067-8.192m-5.014 1.992l2.118 3.213m-2.492-.137c.663-.922 1.865-1.942 2.936-2.768m-.568 18.678c-2.88-.166-4.896-3.2-4.71-6.429");
}

.yefvoprau {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13.535 32.075c-.596 2.035.331 5.009 2.28 6.592c-1.684.31-3.21-.25-4.35-1.935m19.488-22.559c.478-2.204 2.97-5.086 4.178-4.099c1.272 1.04 2.007 6.727 1.677 7.83c-.293.976-2.893.43-4.455-.286c-.752 2.42-2.32 3.933-3.416 2.46c-1.598-2.148-2.59-5.696-1.804-6.654c.814-.992 2.285.176 3.82.75m6.976 5.212a5.8 5.8 0 0 0 2.28.658c-.67 1.485-2.175 1.502-3.245 1.572c.837 2.12.707 3.321-.24 4l.697 2.817m-8.654 4.804c-.28 1.93-1.296 3.637-2.767 5.4c1.335.142 3.305.135 4.748-1.06");
}

.z-4d13bwr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.498 37.384c-.093 1.463-1.292 2.33-2.367 2.562M8.42 37.553c-2.75.238-3.294-2.318-2.704-4.301c1.42-4.776 1.927-4.97 2.05-10.149c.145-5.994 4.646-13.873 12.296-15.227c4.224-.748 7.743-.182 11.027 2.393");
}
</style><path class="latljbvud"/><path class="btxhbfbhi"/><path class="z-4d13bwr"/><path class="x4x4rcc3a"/><path class="yefvoprau"/>`,
		"fallback": "arcticons:neriplayer",
	});
}

export default Component;
