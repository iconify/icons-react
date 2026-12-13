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
		"content": `<style>.bdupdnbml {
  fill: var(--svg-color--247f50, #247f50);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.cobjqpb2u {
  cx: 56.27px;
  cy: 16.72px;
  fill: var(--svg-color--03ff00, #03ff00);
  rx: 5.61px;
  ry: 24.53px;
}

.ft5dv1b6b {
  fill: none;
}

.h27xtdben {
  fill: var(--svg-color--00ff74, #00ff74);
  d: path("M0 0h60v44H0z");
}

.ms4ryka2c {
  cx: 21.94px;
  cy: 12.96px;
  fill: var(--svg-color--03ff00, #03ff00);
  rx: 6.37px;
  ry: 5.55px;
}

.nclhjgj0k {
  fill: var(--svg-color--247f50, #247f50);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.p6hfjc0-o {
  cx: 41.46px;
  cy: 10.01px;
  fill: var(--svg-color--00d0c7, #00d0c7);
  rx: 14.03px;
  ry: 3.39px;
}

.rco5plbjo {
  cx: 51.35px;
  cy: 1.06px;
  fill: var(--svg-color--6effe1, #6effe1);
  rx: 4.99px;
  ry: 10.07px;
}

.sxs1dmwlb {
  fill: var(--svg-color--08060e, #08060e);
  d: path("M11.83 17.72c-2.41 3.44-2.43 8.78 0 12.25h1.63c-2.43-3.47-2.41-8.81 0-12.25zm16.35 0h-1.63c2.41 3.44 2.42 8.78 0 12.25h1.63c2.42-3.47 2.41-8.81 0-12.25");
}

.tcewhq8uu {
  fill: var(--svg-color--fff, #fff);
  d: path("M36.76 42.97c-.33.6-1.1.76-1.65.36L15.96 29.41a1.2 1.2 0 0 1-.46-.92V11.71c0-.93 1.05-1.46 1.8-.92L29 19.31c1.1.8 2.65.46 3.3-.72l9.71-17.25c.2-.35.58-.57.99-.57h15.57c.87 0 1.41.93.99 1.68z");
}

.z523a8bqp {
  cx: 18.43px;
  cy: 30.51px;
  fill: var(--svg-color--00d0c7, #00d0c7);
  rx: 14.03px;
  ry: 6.09px;
}
</style><path class="nclhjgj0k"/><path class="bdupdnbml"/><g class="ft5dv1b6b"><mask id="SVGTUBgmdJX"><path class="tcewhq8uu"/></mask><g mask="url(#SVGTUBgmdJX)" transform="translate(10.016 17.716)scale(.26163)"><path class="h27xtdben"/><g filter="url(#SVGQv8P6csY)"><ellipse transform="rotate(130.6 41.46 10.01)" class="p6hfjc0-o"/></g><g filter="url(#SVGQv8P6csY)"><ellipse transform="rotate(234 18.43 30.5)" class="z523a8bqp"/></g><g filter="url(#SVGQv8P6csY)"><ellipse transform="rotate(23.1 21.94 12.96)" class="ms4ryka2c"/></g><g filter="url(#SVGQv8P6csY)"><ellipse transform="rotate(23.1 56.27 16.72)" class="cobjqpb2u"/></g><g filter="url(#SVGQv8P6csY)"><ellipse transform="rotate(-45 51.35 1.06)" class="rco5plbjo"/></g></g><path class="sxs1dmwlb"/><defs><filter id="SVGQv8P6csY" width="4" height="4" x="-2" y="-2" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="4.6"/></filter></defs></g>`,
		"fallback": "vscode-icons:folder-type-light-vitest-opened",
	});
}

export default Component;
