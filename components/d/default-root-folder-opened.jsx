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
		"content": `<style>.ac5tk8b5g {
  fill: var(--svg-color--ffeebe, #ffeebe);
  d: path("M23.77 8.65h5.43l-9.62 21H14.2Z");
}

.kxlpw-sem {
  fill: var(--svg-color--c09553, #c09553);
  d: path("M19.74 29.9H13.8l9.8-21.5h5.98z");
}

.of_frvb8m {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.tpo-93bpo {
  fill: var(--svg-color--dcb67a, #dcb67a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="tpo-93bpo"/><path class="of_frvb8m"/><path class="kxlpw-sem"/><path class="ac5tk8b5g"/>`,
		"fallback": "vscode-icons:default-root-folder-opened",
	});
}

export default Component;
