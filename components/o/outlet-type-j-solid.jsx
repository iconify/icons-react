import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zmh1x_b_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zmh1x_b_h"/>`,
		"fallback": "iconaut:outlet-type-j-solid",
	});
}

export default Component;
