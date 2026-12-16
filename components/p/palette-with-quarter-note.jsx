import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e6cfsh4cn.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e6cfsh4cn"/>`,
		"fallback": "pinhead:palette-with-quarter-note",
	});
}

export default Component;
