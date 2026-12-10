import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x3m66fbmx.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x3m66fbmx"/>`,
		"fallback": "pullo:alarm-snooze-light",
	});
}

export default Component;
