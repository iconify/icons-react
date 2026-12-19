import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uigpvacqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uigpvacqs"/>`,
		"fallback": "qingicon:switch-square-to-close",
	});
}

export default Component;
