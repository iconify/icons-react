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
		"content": `<style>.ang0-8bkx {
  fill: var(--svg-color--fff, #fff);
  d: path("M0 0h223v236H0z");
}

.dwc4u9pmz {
  stop-color: var(--svg-color--dc087d, #dc087d);
}

.ihp9v4bld {
  stop-color: var(--svg-color--e40035, #e40035);
}

.ja-uenb8g {
  stop-color: var(--svg-color--ff31d9, #ff31d9);
}

.m3um371oc {
  stop-color: var(--svg-color--9717e7, #9717e7);
}

.ogd4x_olp {
  stop-color: var(--svg-color--6c00f5, #6c00f5);
}

.pocirabxc {
  stop-color: var(--svg-color--ff5be1, #ff5be1);
  stop-opacity: 0;
}

.qvdjvbboh {
  d: path("m222.08 39.2l-8.02 125.91L137.4 0zM168.98 202l-57.94 33.06L53.11 202l11.78-28.55h92.3zM111.04 62.67l30.36 73.8H80.68zM7.94 165.11L.01 39.2L84.7 0z");
}

.s_y3ovbsy {
  stop-color: var(--svg-color--f60a48, #f60a48);
}

.u6k56-beg {
  stop-color: var(--svg-color--f20755, #f20755);
}
</style><g transform="translate(0 .21)scale(.98666)"><defs><linearGradient id="SVG0oQFweEJ" x1="49.01" x2="225.83" y1="213.75" y2="129.72" gradientUnits="userSpaceOnUse"><stop offset="0" class="ihp9v4bld"/><stop offset=".24" class="s_y3ovbsy"/><stop offset=".35" class="u6k56-beg"/><stop offset=".49" class="dwc4u9pmz"/><stop offset=".74" class="m3um371oc"/><stop offset="1" class="ogd4x_olp"/></linearGradient><linearGradient id="SVGR3WPgVhx" x1="41.02" x2="156.74" y1="28.34" y2="160.34" gradientUnits="userSpaceOnUse"><stop offset="0" class="ja-uenb8g"/><stop offset="1" class="pocirabxc"/></linearGradient><clipPath id="SVGqpIVPcCN"><path class="ang0-8bkx"/></clipPath></defs><g clip-path="url(#SVGqpIVPcCN)" transform="translate(2.76 1.99)scale(.11923)"><path fill="url(#SVG0oQFweEJ)" class="qvdjvbboh"/><path fill="url(#SVGR3WPgVhx)" class="qvdjvbboh"/></g></g>`,
		"fallback": "vscode-icons:file-type-angular",
	});
}

export default Component;
