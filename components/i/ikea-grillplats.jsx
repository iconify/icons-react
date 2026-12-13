import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g3euk-b8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g3euk-b8g"/>`,
		"fallback": "cbi:ikea-grillplats",
	});
}

export default Component;
