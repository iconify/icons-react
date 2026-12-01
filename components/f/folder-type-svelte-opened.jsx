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
		"content": `<style>.b3bag_bja {
  fill: var(--svg-color--ffb39c, #ffb39c);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.mab0gtb9w {
  fill: var(--svg-color--ff3e00, #ff3e00);
  d: path("M28.78 11.68a6.7 6.7 0 0 0-8.85-1.84l-5 3.12a5.6 5.6 0 0 0-2.62 3.76a5.8 5.8 0 0 0 .6 3.79a6 6 0 0 0-.86 2.1a6 6 0 0 0 1.05 4.53a6.7 6.7 0 0 0 8.83 1.84l5-3.07a5.6 5.6 0 0 0 2.6-3.76a5.8 5.8 0 0 0-.6-3.8a6 6 0 0 0 .88-2.1a6 6 0 0 0-1.06-4.53");
}

.parov8b1s {
  fill: var(--svg-color--ffb39c, #ffb39c);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.tfhvw9a9s {
  fill: var(--svg-color--fff, #fff);
  d: path("M19.44 27.4a4.1 4.1 0 0 1-4.3-1.55a3.5 3.5 0 0 1-.63-2.72a2 2 0 0 1 .12-.46l.09-.28l.26.18a7 7 0 0 0 2 1l.19.05v.18a1 1 0 0 0 .2.73a1.2 1.2 0 0 0 1.3.47a1 1 0 0 0 .32-.13l5-3.12a1 1 0 0 0 .47-.68a1 1 0 0 0-.18-.82a1.2 1.2 0 0 0-1.3-.46a1 1 0 0 0-.31.13l-1.93 1.19a4 4 0 0 1-1 .43a4 4 0 0 1-4.3-1.54a3.5 3.5 0 0 1-.62-2.73A3.4 3.4 0 0 1 16.38 15l5-3.11a4 4 0 0 1 1-.44a4.05 4.05 0 0 1 4.3 1.55a3.5 3.5 0 0 1 .64 2.72l-.12.45l-.1.29l-.25-.18a7 7 0 0 0-2-1l-.18-.05v-.18a1 1 0 0 0-.21-.73a1.2 1.2 0 0 0-1.23-.42a1 1 0 0 0-.31.13l-5 3.1a1 1 0 0 0-.47.69a1 1 0 0 0 .18.82a1.2 1.2 0 0 0 1.3.46a1 1 0 0 0 .3-.13l1.93-1.2a4 4 0 0 1 1-.42a4.05 4.05 0 0 1 4.28 1.55a3.6 3.6 0 0 1 .63 2.72a3.4 3.4 0 0 1-1.57 2.26l-5 3.12a4 4 0 0 1-1 .44");
}
</style><path class="parov8b1s"/><path class="b3bag_bja"/><path class="mab0gtb9w"/><path class="tfhvw9a9s"/>`,
		"fallback": "vscode-icons:folder-type-svelte-opened",
	});
}

export default Component;
