import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.hgztembku {
  d: path("M12.955 17.417a5.49 5.49 0 0 0 4.54-5.657a5.4 5.4 0 0 0-.732-2.51c-.736-1.276.087-2.8.831-3.867q.906-1.296 2.699-3.09a.999.999 0 1 1 1.414 1.414q-1.669 1.67-2.472 2.821c-.274.391-.542.811-.689 1.269c-.03.092-.105.359-.051.453a7.48 7.48 0 0 1-1.929 9.7a7.5 7.5 0 0 1-6.822 1.203a1 1 0 0 1 .602-1.908a5.4 5.4 0 0 0 2.609.172m-1.91-10.834a5.49 5.49 0 0 0-4.54 5.657c.036.884.287 1.746.732 2.51c.37.642.342 1.375.122 2.063c-.208.65-.565 1.247-.953 1.804q-.905 1.296-2.699 3.09a1.002 1.002 0 0 1-1.414-1.414q1.669-1.67 2.472-2.821c.274-.392.542-.811.689-1.269c.03-.092.105-.359.051-.453a7.48 7.48 0 0 1 1.929-9.7a7.4 7.4 0 0 1 3.264-1.436a7.4 7.4 0 0 1 3.558.233a1.001 1.001 0 0 1-.602 1.908a5.4 5.4 0 0 0-2.609-.172");
}

.o00jhlbxo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.293 2.293a.999.999 0 1 1 1.414 1.414L10.444 14.97a.999.999 0 1 1-1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="o00jhlbxo"/><path class="hgztembku"/></g>`,
		"fallback": "coolicons:grok-bulk-round",
	});
}

export default Component;
