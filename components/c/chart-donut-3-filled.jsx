import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y60yhthzb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y60yhthzb"/>`,
		"fallback": "tabler:chart-donut-3-filled",
	});
}

export default Component;
