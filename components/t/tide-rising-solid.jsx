import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f_hn_waob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f_hn_waob"/>`,
		"fallback": "iconaut:tide-rising-solid",
	});
}

export default Component;
