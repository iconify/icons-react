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
		"content": `<style>.hf95y0vuu {
  fill: var(--svg-color--606060, #606060);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.omugg8g-d {
  fill: var(--svg-color--ddd, #ddd);
  fill-rule: evenodd;
  stroke: var(--svg-color--faf3f3, #faf3f3);
  stroke-width: var(--svg-stroke-width--0-3px, 0.3px);
  d: path("M15.25 14.8a.5.5 0 0 0-.48.49v10.66h-.97V15.3c0-.8.65-1.46 1.45-1.46h13c.64 0 .96.79.5 1.24l-8 8h2.26v-1h.97v1.25a.73.73 0 0 1-.73.72H19.8l-1.67 1.67h7.56v-6.06h.97v6.06a.97.97 0 0 1-.97.97h-8.53l-1.7 1.7h12.4a.5.5 0 0 0 .5-.49V17.23h.96v10.66c0 .8-.65 1.46-1.45 1.46h-13a.73.73 0 0 1-.51-1.25l7.96-7.97H20.1v.97h-.97v-1.2c0-.4.33-.74.73-.74h3.43l1.7-1.7h-7.55v6.07h-.97v-6.06a.97.97 0 0 1 .97-.97h8.52l1.7-1.7z");
}

.ooss7dqyj {
  fill: var(--svg-color--606060, #606060);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="ooss7dqyj"/><path class="hf95y0vuu"/><path clip-rule="evenodd" class="omugg8g-d"/>`,
		"fallback": "vscode-icons:folder-type-light-zed-opened",
	});
}

export default Component;
