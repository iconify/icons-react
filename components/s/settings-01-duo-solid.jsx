import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eeeagebxh.css';
import '../../css/x/xu1fe8k_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eeeagebxh"/><path class="xu1fe8k_b"/>`,
		"fallback": "pikaicons:settings-01-duo-solid",
	});
}

export default Component;
