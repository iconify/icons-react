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
		"content": `<style>.a_y-fkb7a {
  fill: var(--svg-color--06cc14, #06cc14);
  d: path("m18.05 29.9l-.21-.02a1.04 1.04 0 0 1-.73-1.22l2.71-14.43a1 1 0 0 1 .45-.68a1 1 0 0 1 .7-.12a1.04 1.04 0 0 1 .72 1.2l-2.71 14.44a1 1 0 0 1-.44.68a1 1 0 0 1-.5.15m5.44-2.04h-.07a1 1 0 0 1-.67-.38a1.1 1.1 0 0 1 .1-1.42l4.66-4.55l-4.64-4.24a1.1 1.1 0 0 1-.14-1.42a1 1 0 0 1 .66-.4a1 1 0 0 1 .71.24l5.47 5a1.1 1.1 0 0 1 .15 1.41l-.15.17l-5.44 5.32a1 1 0 0 1-.64.27m-8.16 0a1 1 0 0 1-.64-.27l-5.45-5.33l-.13-.15a1.1 1.1 0 0 1 .14-1.41l5.47-5a1 1 0 0 1 .7-.24a1 1 0 0 1 .67.4a1.1 1.1 0 0 1-.14 1.42L11.3 21.5l4.66 4.55a1.1 1.1 0 0 1 .1 1.42a1 1 0 0 1-.67.38Z");
}

.l622tp7ts {
  fill: var(--svg-color--14622a, #14622a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}
</style><path class="l622tp7ts"/><path class="a_y-fkb7a"/>`,
		"fallback": "vscode-icons:folder-type-src",
	});
}

export default Component;
