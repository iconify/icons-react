import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tiws_1boj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tiws_1boj"/>`,
		"fallback": "qingicon:square-back-slash",
	});
}

export default Component;
