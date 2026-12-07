import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fne507a6i.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fne507a6i"/>`,
		"fallback": "pinhead:briefcase-with-pen-nib-bottom-right",
	});
}

export default Component;
