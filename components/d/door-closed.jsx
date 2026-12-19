import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a7seh63wb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a7seh63wb"/>`,
		"fallback": "qingicon:door-closed",
	});
}

export default Component;
