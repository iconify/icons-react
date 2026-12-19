import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ukt4-0bwf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ukt4-0bwf"/>`,
		"fallback": "qingicon:video-camera-dot",
	});
}

export default Component;
