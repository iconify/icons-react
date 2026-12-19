import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vq6fm8bvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vq6fm8bvx"/>`,
		"fallback": "qingicon:square-chevron-triangle-up",
	});
}

export default Component;
