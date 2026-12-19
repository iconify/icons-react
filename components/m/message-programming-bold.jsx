import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wvvxzzb8s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wvvxzzb8s"/>`,
		"fallback": "fmicon:message-programming-bold",
	});
}

export default Component;
