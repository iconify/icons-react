import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nz3obpq_e.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nz3obpq_e"/>`,
		"fallback": "pinhead:tired-face-with-z-in-circle",
	});
}

export default Component;
