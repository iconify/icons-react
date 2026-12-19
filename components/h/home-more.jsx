import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f8z3d7b7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f8z3d7b7q"/>`,
		"fallback": "qingicon:home-more",
	});
}

export default Component;
