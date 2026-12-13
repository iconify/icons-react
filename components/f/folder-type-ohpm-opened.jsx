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
		"content": `<style>.eydsxacqg {
  fill: var(--svg-color--5194c8, #5194c8);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.m3937pbho {
  stop-color: var(--svg-color--3fa9f5, #3fa9f5);
}

.o9__yub6n {
  fill: var(--svg-color--5194c8, #5194c8);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.qnb7kxbxu {
  d: path("M0 12.2h31v2.56H0zm0 5.1h31v2.53H0z");
}

.s-4pn2b8x {
  d: path("M23.17 9.66A11.54 11.54 0 1 0 25 17.3h-2.5A9.07 9.07 0 1 1 20 9.66z");
}

.uumho3jtv {
  stop-color: var(--svg-color--7ac943, #7ac943);
}

.wu3ndcc9t {
  fill: none;
  stroke-width: var(--svg-stroke-width--2-51px, 2.51px);
  d: path("M13.53 10.74a5.26 5.26 0 0 1 0 10.52m0-15.56a10.3 10.3 0 0 1 0 20.6m0-25.56a15.28 15.28 0 0 1 0 30.56");
}
</style><path class="eydsxacqg"/><path class="o9__yub6n"/><g transform="translate(8.62 10.4)scale(.71111)"><defs><linearGradient id="SVG1IM3KeRm" x1="1.9" x2="27.2" gradientUnits="userSpaceOnUse"><stop class="m3937pbho"/><stop offset="1" class="uumho3jtv"/></linearGradient><clipPath id="SVGzihVvbtG"><path class="qnb7kxbxu"/></clipPath></defs><path fill="url(#SVG1IM3KeRm)" class="s-4pn2b8x"/><path stroke="url(#SVG1IM3KeRm)" clip-path="url(#SVGzihVvbtG)" class="wu3ndcc9t"/></g>`,
		"fallback": "vscode-icons:folder-type-ohpm-opened",
	});
}

export default Component;
