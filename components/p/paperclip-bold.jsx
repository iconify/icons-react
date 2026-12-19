import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r73sc1vuk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r73sc1vuk"/>`,
		"fallback": "fmicon:paperclip-bold",
	});
}

export default Component;
