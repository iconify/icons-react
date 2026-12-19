import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/the-99bsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="the-99bsq"/>`,
		"fallback": "qingicon:loss-function",
	});
}

export default Component;
