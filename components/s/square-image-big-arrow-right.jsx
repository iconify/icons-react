import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hg5hz5ikb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hg5hz5ikb"/>`,
		"fallback": "qingicon:square-image-big-arrow-right",
	});
}

export default Component;
