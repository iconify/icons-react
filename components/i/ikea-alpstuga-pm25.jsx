import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dabtsib2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dabtsib2r"/>`,
		"fallback": "cbi:ikea-alpstuga-pm25",
	});
}

export default Component;
