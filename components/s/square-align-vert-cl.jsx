import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yovzt4zkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yovzt4zkt"/>`,
		"fallback": "qingicon:square-align-vert-cl",
	});
}

export default Component;
