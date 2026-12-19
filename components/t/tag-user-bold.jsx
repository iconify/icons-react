import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/prrvavbuz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="prrvavbuz"/>`,
		"fallback": "fmicon:tag-user-bold",
	});
}

export default Component;
