import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h8_aw9x-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h8_aw9x-m"/>`,
		"fallback": "qingicon:stacked-horiz-end",
	});
}

export default Component;
