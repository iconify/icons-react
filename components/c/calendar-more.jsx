import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zak573btl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zak573btl"/>`,
		"fallback": "qingicon:calendar-more",
	});
}

export default Component;
