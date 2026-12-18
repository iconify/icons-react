import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y1tq_jblw.css';
import '../../css/e/ed7snpunz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y1tq_jblw"/><path class="ed7snpunz"/>`,
		"fallback": "pikaicons:download-bar-down-contrast",
	});
}

export default Component;
