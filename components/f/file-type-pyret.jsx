import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ei_fh3b_w {
  fill: var(--svg-color--ee1e10, #ee1e10);
  stroke-width: var(--svg-stroke-width--20px, 20px);
  d: path("M325.14 285.14c4-26 41.7-24.7 41.4-65.5c-.2-19.6-1.34-119.36-131.6-120.1h.9c-130.29.74-130.03 100.58-131.6 120.08c-3.6 45.03 40.6 42.03 45.82 65.34c12.86 61.8 22.3 115.8 91 117.3c66.82.43 73.1-55.49 84.08-117.12z");
}

.ht8_1jbky {
  fill: none;
  stroke: var(--svg-color--231f20, #231f20);
  stroke-width: var(--svg-stroke-width--6-07px, 6.07px);
  d: path("M271 176c24 16 83 34 83 34");
}

.jc2cqebjh {
  d: path("M111.55 432.8c19.5-46.84 18.23-45.07 107.79-156.8l-37.77-26.98S95.1 385.94 77.85 394.05c-15.63 7.36-42.47 5.3-47.84 19c-11.03 28.1 33.31 37.6 33.31 37.6s-2 27.3 20.5 25.3c39.05-3.49 17.46-18.5 27.73-43.17z");
}

.jxqi2jbpi {
  stroke: var(--svg-color--000, #000);
}

.ohqx7bh8n {
  stroke-width: var(--svg-stroke-width--4-86px, 4.86px);
  d: path("M208.12 236.33a24 24 0 0 1-24 24a24.1 24.1 0 0 1-24.15-24a24 24 0 0 1 24-24a24.1 24.1 0 0 1 24.15 24Z");
}

.r8zoe6bzv {
  fill: none;
  stroke: var(--svg-color--020202, #020202);
  stroke-linecap: round;
  stroke-width: var(--svg-stroke-width--8-5px, 8.5px);
}

.rwgr78q7l {
  d: path("M92.6 105.6c44.8 32.32 266.82 285.78 276.41 319.03s-.86 49.11 28.38 53.24c35.17 4.98 36.1-31.9 36.1-31.9s63.54-6.83 57.54-33.83c-25-45-41.6-13.5-70-14s-292.9-320.5-297.2-341c-3.98-18.55-14.15-51.12-40-46.78c-32.67 5.48-13.8 43.78-13.8 43.78s-70-20-58.9 34c8.65 42.03 57.68.3 81.46 17.45z");
}

.s8qiivuts {
  stroke-width: var(--svg-stroke-width--24-3px, 24.3px);
  d: path("M235.38 198.82s-10.3 74 32.2 71.3c15.88-1.11 46.1-14.78 51.76-19.53c4.6-3.9-11.4-43-35.1-54.4c-24.76-11.98-48.86 2.63-48.86 2.63");
}

.shykxiqjd {
  d: path("M208.25 331.98v26.12");
}

.x0u3hzg6c {
  fill: var(--svg-color--fff, #fff);
  stroke: var(--svg-color--000, #000);
  stroke-width: var(--svg-stroke-width--20px, 20px);
}

.y-dc39-ic {
  d: path("M192.84 338.36s27.18 15.28 48.29 15.28c21 0 46.5-16.5 46.5-16.5");
}

.z_3m6qbnr {
  fill: var(--svg-color--0c46ff, #0c46ff);
  stroke-width: var(--svg-stroke-width--20px, 20px);
  d: path("M364.9 218c-.92 34.16-35.15 47.56-35.15 47.56c-5.6 4.8-35.3-10.6-62.8-29.2c-35.08-23.73-95.7-120.58-95.7-120.58s-2.2-14.4 64.7-16.3c67-2 102 41.6 107.14 50.1c5.17 8.5 18.52 28.76 21.8 68.45z");
}
</style><defs><g id="SVGX61WJemU"><g class="x0u3hzg6c"><path class="rwgr78q7l"/><path class="jc2cqebjh"/></g><path class="ht8_1jbky"/><g class="jxqi2jbpi"><path class="ei_fh3b_w"/><path class="ohqx7bh8n"/><path class="z_3m6qbnr"/><path class="s8qiivuts"/></g><g class="r8zoe6bzv"><path class="y-dc39-ic"/><path id="SVGPJTv2b5X" class="shykxiqjd"/><use x="32.88" y="4.86" href="#SVGPJTv2b5X"/><use x="65.75" href="#SVGPJTv2b5X"/></g></g></defs><use href="#SVGX61WJemU" transform="translate(2.03 2.4)scale(.0557)"/>`,
		"fallback": "vscode-icons:file-type-pyret",
	});
}

export default Component;
