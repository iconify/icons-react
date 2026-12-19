import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vewk2n-xo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vewk2n-xo"/>`,
		"fallback": "fmicon:video-square-bold",
	});
}

export default Component;
