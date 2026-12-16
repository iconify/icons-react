import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d3h2x0eps.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d3h2x0eps"/>`,
		"fallback": "withicons:flask-round-solid",
	});
}

export default Component;
