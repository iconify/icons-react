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

.kg_0zpb1m {
  fill: var(--svg-color--db847b, #db847b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.n6t2ov0bq {
  fill: var(--svg-color--db847b, #db847b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.rgkryjbyc {
  width: 2.54px;
  height: 2.54px;
  x: 4.55px;
  y: 4.54px;
  rx: 0.64px;
}

.wxua5ih7q {
  fill: var(--svg-color--fff, #fff);
  d: path("m19.08 17.21l4.53 2.75l-4.53 2.72z");
}

.wycjhibbk {
  fill: var(--svg-color--fff, #fff);
  d: path("M0 0h32v32H0z");
}
</style><path class="n6t2ov0bq"/><path class="kg_0zpb1m"/><mask id="SVGhzYdycph"><path class="wycjhibbk"/><g id="SVG3hbajdnT"><rect id="SVGUeJ02cjk" class="rgkryjbyc"/><use y="3.82" href="#SVGUeJ02cjk"/><use y="7.64" href="#SVGUeJ02cjk"/><use y="11.46" href="#SVGUeJ02cjk"/><use y="15.28" href="#SVGUeJ02cjk"/><use y="19.1" href="#SVGUeJ02cjk"/></g><use x="20.36" href="#SVG3hbajdnT"/></mask><g mask="url(#SVGhzYdycph)" transform="translate(9.46 8.57)scale(.71429)"><rect class="gf2sunb3l"/><path class="bz9og8b0w"/></g><path class="wxua5ih7q"/>`,
		"fallback": "vscode-icons:folder-type-video-opened",
	});
}

export default Component;
