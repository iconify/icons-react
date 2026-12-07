import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wt6p-jcez.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wt6p-jcez"/>`,
		"fallback": "pinhead:paper-outline-with-justified-text-beside-pencil",
	});
}

export default Component;
