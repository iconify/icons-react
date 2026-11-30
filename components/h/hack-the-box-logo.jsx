import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ivc4uho0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ivc4uho0e"/>`,
		"fallback": "kineticons:hack-the-box-logo",
	});
}

export default Component;
