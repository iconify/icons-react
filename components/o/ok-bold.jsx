import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/czs73bu5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="czs73bu5x"/>`,
		"fallback": "fmicon:ok-bold",
	});
}

export default Component;
