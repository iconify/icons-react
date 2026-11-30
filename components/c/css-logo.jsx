import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yg7cvj0dn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yg7cvj0dn"/>`,
		"fallback": "kineticons:css-logo",
	});
}

export default Component;
