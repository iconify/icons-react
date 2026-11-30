import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e4gsc5boz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e4gsc5boz"/>`,
		"fallback": "kineticons:mapbox-logo-filled",
	});
}

export default Component;
