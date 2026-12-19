import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rf0a8h5rv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rf0a8h5rv"/>`,
		"fallback": "fmicon:quote-down-circle-bold",
	});
}

export default Component;
