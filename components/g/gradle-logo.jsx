import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wy30_ptbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wy30_ptbi"/>`,
		"fallback": "kineticons:gradle-logo",
	});
}

export default Component;
