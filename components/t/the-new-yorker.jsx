import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e_qlzccwr.css';

const viewBox = {"width":604.097,"height":77.111};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e_qlzccwr"/>`,
		"fallback": "thesvg-color:the-new-yorker",
	});
}

export default Component;
