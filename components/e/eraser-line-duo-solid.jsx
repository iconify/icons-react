import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qh9saab-r.css';
import '../../css/b/bfzk8ih3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qh9saab-r"/><path class="bfzk8ih3q"/>`,
		"fallback": "pikaicons:eraser-line-duo-solid",
	});
}

export default Component;
