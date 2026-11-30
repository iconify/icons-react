import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wr4-4fbui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wr4-4fbui"/>`,
		"fallback": "kineticons:mixpanel-logo-filled",
	});
}

export default Component;
