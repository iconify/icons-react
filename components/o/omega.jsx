import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/edgrk9bsf.css';

const viewBox = {"width":254,"height":135};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="edgrk9bsf"/>`,
		"fallback": "thesvg-color:omega",
	});
}

export default Component;
