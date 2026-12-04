import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d62rfr6qe.css';

const viewBox = {"width":1180.5,"height":250};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d62rfr6qe"/>`,
		"fallback": "thesvg-color:stellantis",
	});
}

export default Component;
