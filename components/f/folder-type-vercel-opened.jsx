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
		"content": `<style>.b00rwtzfw {
  fill: var(--svg-color--666, #666);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.q4efucbmz {
  d: path("m22.01 14.09l8.38 14.9H13.63z");
}

.qz82aigca {
  fill: var(--svg-color--666, #666);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.vc--wpv5i {
  stop-color: var(--svg-color--fff, #fff);
}
</style><defs><linearGradient id="SVGlXKITdib" x1="44.08" x2="22.89" y1="49.98" y2="20.89" gradientUnits="userSpaceOnUse"><stop offset="0"/><stop offset="1" class="vc--wpv5i"/></linearGradient></defs><path class="b00rwtzfw"/><path class="qz82aigca"/><path fill="url(#SVGlXKITdib)" transform="translate(-.49)" class="q4efucbmz"/>`,
		"fallback": "vscode-icons:folder-type-vercel-opened",
	});
}

export default Component;
