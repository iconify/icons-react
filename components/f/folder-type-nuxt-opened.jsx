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
		"content": `<style>.h2hifmb3s {
  fill: var(--svg-color--00dc82, #00dc82);
  d: path("M20.38 27.82h8.86a1.6 1.6 0 0 0 1.39-.8a1.6 1.6 0 0 0 0-1.58l-5.95-10.16a1.6 1.6 0 0 0-.6-.58a1.6 1.6 0 0 0-1.6 0a1.6 1.6 0 0 0-.58.58l-1.52 2.6l-2.98-5.09a1.6 1.6 0 0 0-.59-.58a1.6 1.6 0 0 0-1.6 0a1.6 1.6 0 0 0-.59.58l-7.4 12.65a1.6 1.6 0 0 0 0 1.59a1.6 1.6 0 0 0 1.38.79h5.57q3.28-.02 4.95-2.82l2.71-4.64l1.46-2.48l4.36 7.45h-5.82zm-6.3-2.49h-3.89l5.82-9.94l2.9 4.97l-1.94 3.32c-.74 1.21-1.58 1.65-2.9 1.65");
}

.qx6m8obgw {
  fill: var(--svg-color--fff, #fff);
  d: path("M7 12h24v16H7z");
}

.vveb8lb6f {
  fill: var(--svg-color--7faecc, #7faecc);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.xrc1c97fb {
  fill: var(--svg-color--7faecc, #7faecc);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><defs><clipPath id="SVGHByoEeTK"><path class="qx6m8obgw"/></clipPath></defs><path class="xrc1c97fb"/><path class="vveb8lb6f"/><g clip-path="url(#SVGHByoEeTK)" transform="translate(-1)"><path class="h2hifmb3s"/></g>`,
		"fallback": "vscode-icons:folder-type-nuxt-opened",
	});
}

export default Component;
