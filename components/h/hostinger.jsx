import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vic-yr3wf.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vic-yr3wf"/>`,
		"fallback": "selfhst:hostinger",
	});
}

export default Component;
