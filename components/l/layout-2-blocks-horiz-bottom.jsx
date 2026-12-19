import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fbpbt0ile.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fbpbt0ile"/>`,
		"fallback": "qingicon:layout-2-blocks-horiz-bottom",
	});
}

export default Component;
