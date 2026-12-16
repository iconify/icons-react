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
		"content": `<style>.bz9og8b0w {
  fill: var(--svg-color--e75749, #e75749);
  d: path("M3.28 16V4.55A2.55 2.55 0 0 1 5.82 2h20.34a2.55 2.55 0 0 1 2.55 2.55V16z");
}

.gf2sunb3l {
  width: 25.45px;
  height: 28px;
  x: 3.27px;
  y: 2px;
  fill: var(--svg-color--c0392b, #c0392b);
  rx: 2.55px;
}

.rgkryjbyc {
  width: 2.54px;
  height: 2.54px;
  x: 4.55px;
  y: 4.54px;
  rx: 0.64px;
}

.sxeo7d-4l {
  fill: var(--svg-color--fff, #fff);
  d: path("m13.46 12.1l6.35 3.85l-6.35 3.8z");
}

.wycjhibbk {
  fill: var(--svg-color--fff, #fff);
  d: path("M0 0h32v32H0z");
}
</style><mask id="SVGhzYdycph"><path class="wycjhibbk"/><g id="SVG3hbajdnT"><rect id="SVGUeJ02cjk" class="rgkryjbyc"/><use y="3.82" href="#SVGUeJ02cjk"/><use y="7.64" href="#SVGUeJ02cjk"/><use y="11.46" href="#SVGUeJ02cjk"/><use y="15.28" href="#SVGUeJ02cjk"/><use y="19.1" href="#SVGUeJ02cjk"/></g><use x="20.36" href="#SVG3hbajdnT"/></mask><g mask="url(#SVGhzYdycph)"><rect class="gf2sunb3l"/><path class="bz9og8b0w"/></g><path class="sxeo7d-4l"/>`,
		"fallback": "vscode-icons:file-type-video",
	});
}

export default Component;
