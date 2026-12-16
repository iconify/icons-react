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
		"content": `<style>.h2z5gx4mi {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M18.484 14.884A10.66 10.66 0 0 1 24 13.345A10.655 10.655 0 0 1 34.655 24a10.66 10.66 0 0 1-1.577 5.578m-3.562 3.538A10.66 10.66 0 0 1 24 34.655A10.655 10.655 0 0 1 13.345 24a10.66 10.66 0 0 1 1.577-5.578M26.73 5.23A2.73 2.73 0 0 1 24 7.96a2.73 2.73 0 0 1-2.73-2.73A2.73 2.73 0 0 1 24 2.5a2.73 2.73 0 0 1 2.73 2.73m0 37.54A2.73 2.73 0 0 1 24 45.5a2.73 2.73 0 0 1-2.73-2.73A2.73 2.73 0 0 1 24 40.04a2.73 2.73 0 0 1 2.73 2.73m16.04-16.04A2.73 2.73 0 0 1 40.04 24a2.73 2.73 0 0 1 2.73-2.73A2.73 2.73 0 0 1 45.5 24a2.73 2.73 0 0 1-2.73 2.73m-37.54 0A2.73 2.73 0 0 1 2.5 24a2.73 2.73 0 0 1 2.73-2.73A2.73 2.73 0 0 1 7.96 24a2.73 2.73 0 0 1-2.73 2.73");
}

.r2u10lbcz {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 20.536c-.542 0-1.094.28-1.585.721c-.628.205-1.147.542-1.418 1.01c-.272.47-.304 1.087-.168 1.733c-.136.646-.104 1.263.168 1.732c.27.47.79.809 1.418 1.013c.49.441 1.043.722 1.585.722s1.094-.28 1.585-.722c.628-.204 1.147-.544 1.418-1.013c.272-.469.304-1.086.168-1.732c.136-.646.104-1.263-.168-1.732c-.27-.47-.79-.806-1.418-1.01c-.49-.442-1.043-.722-1.585-.722m2.724-15.125a18.79 18.79 0 0 1 15.865 15.865m-37.178 0A18.79 18.79 0 0 1 21.276 5.411m0 37.178A18.79 18.79 0 0 1 5.411 26.724m37.178 0a18.79 18.79 0 0 1-15.865 15.865");
}

.xrcwkqm4k {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.35 33.912a2.51 2.51 0 0 1-2.51-2.511a2.51 2.51 0 0 1 2.51-2.512a2.51 2.51 0 0 1 2.512 2.512a2.51 2.51 0 0 1-2.511 2.511M16.65 19.11a2.51 2.51 0 0 1-2.512-2.51a2.51 2.51 0 0 1 2.511-2.512a2.51 2.51 0 0 1 2.512 2.511a2.51 2.51 0 0 1-2.512 2.512");
}
</style><path class="r2u10lbcz"/><path class="h2z5gx4mi"/><path class="xrcwkqm4k"/>`,
		"fallback": "arcticons:valenced-manager",
	});
}

export default Component;
