import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/roy9y0qct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="roy9y0qct"/>`,
		"fallback": "qingicon:shape-rhombus",
	});
}

export default Component;
