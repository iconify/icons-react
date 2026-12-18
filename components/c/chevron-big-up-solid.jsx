import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ouri6hbwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ouri6hbwu"/>`,
		"fallback": "pikaicons:chevron-big-up-solid",
	});
}

export default Component;
