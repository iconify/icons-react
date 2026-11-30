import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qrdkxql4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qrdkxql4f"/>`,
		"fallback": "kineticons:opencv-logo-filled",
	});
}

export default Component;
