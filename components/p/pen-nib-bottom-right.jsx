import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ey03h985l.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ey03h985l"/>`,
		"fallback": "pinhead:pen-nib-bottom-right",
	});
}

export default Component;
