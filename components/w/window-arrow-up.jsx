import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eoa9v-eyz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eoa9v-eyz"/>`,
		"fallback": "qingicon:window-arrow-up",
	});
}

export default Component;
