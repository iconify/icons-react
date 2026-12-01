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
		"content": `<style>.hi_f_e58q {
  fill: var(--svg-color--c7c7c7, #c7c7c7);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.tp1q8vb7e {
  fill: var(--svg-color--c7c7c7, #c7c7c7);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.wz1ge9b0t {
  fill-rule: evenodd;
  d: path("M15.84 15.36a.5.5 0 0 0-.48.48v10.67h-.97V15.84c0-.8.65-1.45 1.45-1.45h12.99c.65 0 .97.78.51 1.24l-8 8h2.26v-1h.97v1.24a.73.73 0 0 1-.73.73h-3.47l-1.66 1.66h7.55V20.2h.97v6.06a.97.97 0 0 1-.97.97h-8.52l-1.7 1.7h12.4a.5.5 0 0 0 .49-.48V17.78h.97v10.66c0 .8-.65 1.46-1.45 1.46h-13a.73.73 0 0 1-.5-1.24l7.96-7.97H20.7v.97h-.97v-1.21c0-.4.33-.73.73-.73h3.43l1.7-1.7h-7.56v6.06h-.97v-6.06a.97.97 0 0 1 .97-.97h8.53l1.7-1.7z");
}
</style><path class="hi_f_e58q"/><path class="tp1q8vb7e"/><path clip-rule="evenodd" class="wz1ge9b0t"/>`,
		"fallback": "vscode-icons:folder-type-zed-opened",
	});
}

export default Component;
