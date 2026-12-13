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
		"content": `<style>.b_j8v5r3t {
  d: path("M23.2 9.66a11.54 11.54 0 1 0 1.83 7.64h-2.5a9.07 9.07 0 1 1-2.5-7.64z");
}

.m3937pbho {
  stop-color: var(--svg-color--3fa9f5, #3fa9f5);
}

.p4zbtoo1p {
  fill: none;
  stroke-width: var(--svg-stroke-width--2-51px, 2.51px);
  d: path("M13.56 10.74a5.26 5.26 0 0 1 0 10.52m0-15.56a10.3 10.3 0 0 1 0 20.6m0-25.45a15.16 15.16 0 0 1 0 30.32");
}

.qnb7kxbxu {
  d: path("M0 12.2h31v2.56H0zm0 5.1h31v2.53H0z");
}

.uumho3jtv {
  stop-color: var(--svg-color--7ac943, #7ac943);
}
</style><defs><linearGradient id="SVG1IM3KeRm" x1="1.9" x2="27.2" gradientUnits="userSpaceOnUse"><stop class="m3937pbho"/><stop offset="1" class="uumho3jtv"/></linearGradient><clipPath id="SVGzihVvbtG"><path class="qnb7kxbxu"/></clipPath></defs><path fill="url(#SVG1IM3KeRm)" class="b_j8v5r3t"/><path stroke="url(#SVG1IM3KeRm)" clip-path="url(#SVGzihVvbtG)" class="p4zbtoo1p"/>`,
		"fallback": "vscode-icons:file-type-ohpm",
	});
}

export default Component;
