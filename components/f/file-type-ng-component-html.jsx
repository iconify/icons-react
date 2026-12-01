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

.e2e82nbve {
  stop-color: var(--svg-color--b13138, #b13138);
}

.fk1eaksiv {
  fill: var(--svg-color--ebebeb, #ebebeb);
  d: path("M23.69 21.39h-2.02l-.14-1.57h2.16v-1.53h-3.84l.04.41l.38 4.22h3.42zm0 3.97h-.01l-1.7-.46l-.11-1.22h-1.53l.21 2.4l3.13.87h.01z");
}

.ho413kbqm {
  stop-color: var(--svg-color--de3641, #de3641);
}

.k5f14_6il {
  fill: var(--svg-color--fff, #fff);
  d: path("M23.69 21.39v1.53h1.88l-.18 1.98l-1.7.46v1.59l3.13-.87l.03-.26l.35-4.02l.04-.41zm0-3.1v1.53h3.69l.03-.35l.07-.77l.04-.41z");
}

.n54o3ib_j {
  fill: var(--svg-color--f1662a, #f1662a);
  d: path("m23.69 28.54l4.05-1.12l.95-10.66h-5z");
}

.obrcr5v8r {
  fill: var(--svg-color--e44f26, #e44f26);
  d: path("m18.69 28.21l-1.11-12.47H29.8l-1.11 12.47l-5.01 1.39z");
}

.qvdjvbboh {
  d: path("m222.08 39.2l-8.02 125.91L137.4 0zM168.98 202l-57.94 33.06L53.11 202l11.78-28.55h92.3zM111.04 62.67l30.36 73.8H80.68zM7.94 165.11L.01 39.2L84.7 0z");
}

.yagxylmfe {
  stop-color: var(--svg-color--de3641, #de3641);
  stop-opacity: 0;
}
</style><g transform="translate(0 .21)scale(.98666)"><defs><linearGradient id="SVGsG9qJbtn"><stop offset="0" class="ho413kbqm"/><stop offset="1" class="e2e82nbve"/></linearGradient><linearGradient id="SVGBu3X2bSJ"><stop offset="0" class="ho413kbqm"/><stop offset="1" class="yagxylmfe"/></linearGradient><clipPath id="SVGqpIVPcCN"><path class="ang0-8bkx"/></clipPath></defs><g clip-path="url(#SVGqpIVPcCN)" transform="translate(2.76 1.99)scale(.11923)"><path fill="url(#SVGsG9qJbtn)" class="qvdjvbboh"/><path fill="url(#SVGBu3X2bSJ)" class="qvdjvbboh"/></g><path class="obrcr5v8r"/><path class="n54o3ib_j"/><path class="fk1eaksiv"/><path class="k5f14_6il"/></g>`,
		"fallback": "vscode-icons:file-type-ng-component-html",
	});
}

export default Component;
