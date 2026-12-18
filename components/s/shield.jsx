import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y1ut8hiii.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y1ut8hiii"/>`,
		"fallback": "kubai-line:shield",
	});
}

export default Component;
