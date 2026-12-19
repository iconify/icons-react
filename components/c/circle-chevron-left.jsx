import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-uutt3ev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-uutt3ev"/>`,
		"fallback": "qingicon:circle-chevron-left",
	});
}

export default Component;
