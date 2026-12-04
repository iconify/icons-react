import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pfl33bpsf.css';

const viewBox = {"width":250,"height":88};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pfl33bpsf"/>`,
		"fallback": "thesvg-color:asics",
	});
}

export default Component;
