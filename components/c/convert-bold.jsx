import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gvtu_op7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gvtu_op7z"/>`,
		"fallback": "fmicon:convert-bold",
	});
}

export default Component;
