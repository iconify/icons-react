import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tf2u-obrf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tf2u-obrf"/>`,
		"fallback": "kineticons:raspberry-pi-logo",
	});
}

export default Component;
