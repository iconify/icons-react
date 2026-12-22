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
		"content": `<style>.f4sn9e58l {
  fill: currentColor;
  d: path("m3.106 7.553l1-2C4.848 4.069 6.307 3 8 3h8c1.693 0 3.152 1.069 3.894 2.553l1 1.999v.001c.07.139.106.292.106.447v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 21H8a5 5 0 0 1-5-5V8c0-.155.036-.308.106-.447M5 9v7a3.004 3.004 0 0 0 3 3h8a3 3 0 0 0 3-3V9Zm6.707 8.707A1 1 0 0 1 11 18H9a1 1 0 0 1-1-1v-2c0-.265.105-.52.293-.707L11.586 11a2 2 0 0 1 2.828 0l.586.586a2 2 0 0 1 0 2.828ZM10.586 16l3-3l-.586-.586l-3 3V16Z");
}
</style><path class="f4sn9e58l"/>`,
		"fallback": "coolicons:package-edit-fill-round",
	});
}

export default Component;
