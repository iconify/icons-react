import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_8_vuleh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_8_vuleh"/>`,
		"fallback": "qingicon:circle-image-plus",
	});
}

export default Component;
