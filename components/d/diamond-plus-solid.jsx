import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xw-hb4itw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xw-hb4itw"/>`,
		"fallback": "iconaut:diamond-plus-solid",
	});
}

export default Component;
