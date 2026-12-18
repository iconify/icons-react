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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.irjexvxxi {
  d: path("M17.25 2.333L17.485 3C17.826 3.964 18 4.978 18 6C18 7.022 17.826 8.037 17.485 9L17.25 9.667M21.467 2.231L21.649 3C21.882 3.983 22 4.99 22 6C22 8.282 21.399 10.524 20.258 12.5L19.97 13M1.7071 1.7071L22.2929 22.2929");
}

.x0t5iub0o {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M16.5018 16.5018C16.822 17.2859 17 18.1306 17 19L17 21C17 21.552 16.552 22 16 22L2 22C1.448 22 1 21.552 1 21L1 19C1 15.272 4.272 12 8 12L10 12C10.8694 12 11.7141 12.178 12.4982 12.4982ZM6.9063 2.6637C7.5307 2.2488 8.2562 2 9 2C11.071 2 13 3.929 13 6C13 6.7438 12.7512 7.4693 12.3363 8.0937Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="x0t5iub0o"/><path class="irjexvxxi"/></g>`,
		"fallback": "keyline-icons:user-voice-off-sharp-fill",
	});
}

export default Component;
