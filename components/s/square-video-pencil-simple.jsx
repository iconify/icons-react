import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fxlsa4wmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fxlsa4wmb"/>`,
		"fallback": "qingicon:square-video-pencil-simple",
	});
}

export default Component;
