import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/utkpabb6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="utkpabb6m"/>`,
		"fallback": "fmicon:refresh-2-outline",
	});
}

export default Component;
