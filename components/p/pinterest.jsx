import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yvz8z9bme.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yvz8z9bme"/>`,
		"fallback": "pikaicons:pinterest",
	});
}

export default Component;
