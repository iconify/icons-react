import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f_vn1gbcx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f_vn1gbcx"/>`,
		"fallback": "qingicon:text-align-left",
	});
}

export default Component;
