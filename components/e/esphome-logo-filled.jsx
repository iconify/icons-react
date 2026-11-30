import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qzt9pcbuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qzt9pcbuz"/>`,
		"fallback": "kineticons:esphome-logo-filled",
	});
}

export default Component;
