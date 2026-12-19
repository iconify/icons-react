import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p1c0-d4nu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p1c0-d4nu"/>`,
		"fallback": "qingicon:user-arrow-left",
	});
}

export default Component;
