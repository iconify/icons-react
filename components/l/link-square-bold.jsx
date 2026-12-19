import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f_i6ubhis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f_i6ubhis"/>`,
		"fallback": "fmicon:link-square-bold",
	});
}

export default Component;
