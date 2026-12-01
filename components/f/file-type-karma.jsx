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
		"content": `<style>.smb4cy1mf {
  fill: var(--svg-color--429f87, #429f87);
  d: path("m18.879 20.043l4.256 6.35h6.73l-7.627-11.267zM5.314 23.448l3.118-2.933l4.983 5.881l-3.2-11.8l-2.7 4.442z");
}

.y3bz9fj8m {
  fill: var(--svg-color--56c5a8, #56c5a8);
  d: path("m5.313 23.448l4.902-8.853l-3.116 2.938l-4.984-5.882l3.199 11.794m23.91-18.369h-6.73l-4.12 6.09v-6.09h-6.177v6.315l3.291 12.13l.767 2.874h2.115v-5.33z");
}
</style><path class="smb4cy1mf"/><path class="y3bz9fj8m"/>`,
		"fallback": "vscode-icons:file-type-karma",
	});
}

export default Component;
