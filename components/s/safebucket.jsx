import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f0w4n8bjf.css';
import '../../css/i/i7jhbh_wb.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f0w4n8bjf"/><path class="i7jhbh_wb"/>`,
		"fallback": "selfhst:safebucket",
	});
}

export default Component;
