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
		"content": `<style>.bp0j-xbqp {
  fill: var(--svg-color--215896, #215896);
  d: path("m7.43 7.4l-4.9 8.47v.01a1.3 1.3 0 0 0-.38.91a1.3 1.3 0 0 0 .38.91l4.06 4.06L22.46 28l3.59-2l-.1-.09h-.03l-9.95-9.96z");
}

.cg_chgfnu {
  fill: var(--svg-color--58b6f0, #58b6f0);
  d: path("m7.43 7.46l8.66 8.66l9.95 9.97l-.72 3.78H14.1l-3.92-4a6.4 6.4 0 0 1-1.6-3.57h-.03z");
}

.ianjb-2-z {
  fill: var(--svg-color--66c3fa, #66c3fa);
  d: path("M16.79 2.16a1.3 1.3 0 0 0-.9.37l-.02.01l-8.47 4.9l8.45 8.45v.01l10.16 10.16l1.94-3.49L20.96 5.8l-3.25-3.25a1.3 1.3 0 0 0-.92-.38Z");
}

.uv2a9jbed {
  fill: var(--svg-color--235997, #235997);
  d: path("m7.37 7.42l8.65 8.65h.01l9.95 9.97l3.8-.72V14.1l-4-3.92a6.4 6.4 0 0 0-3.58-1.6v-.03z");
}
</style><path class="ianjb-2-z"/><path class="bp0j-xbqp"/><path class="uv2a9jbed"/><path class="cg_chgfnu"/>`,
		"fallback": "vscode-icons:file-type-dartlang",
	});
}

export default Component;
