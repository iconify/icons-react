import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/luy8bac5e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="luy8bac5e"/>`,
		"fallback": "qingicon:video-camera-play",
	});
}

export default Component;
