import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ics001w3p.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ics001w3p"/>`,
		"fallback": "pinhead:briefcase-with-pencil",
	});
}

export default Component;
