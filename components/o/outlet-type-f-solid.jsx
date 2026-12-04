import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uo4vui4ds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uo4vui4ds"/>`,
		"fallback": "iconaut:outlet-type-f-solid",
	});
}

export default Component;
