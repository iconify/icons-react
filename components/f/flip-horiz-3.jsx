import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-td_y6ug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-td_y6ug"/>`,
		"fallback": "qingicon:flip-horiz-3",
	});
}

export default Component;
