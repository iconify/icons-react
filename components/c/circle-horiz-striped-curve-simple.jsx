import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j47ku44_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j47ku44_w"/>`,
		"fallback": "qingicon:circle-horiz-striped-curve-simple",
	});
}

export default Component;
