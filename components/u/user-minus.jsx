import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/izqukac9g.css';
import '../../css/y/yblfttxps.css';
import '../../css/e/edexk8bbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="izqukac9g"/><path class="yblfttxps"/><path class="edexk8bbc"/></g>`,
		"fallback": "matita:user-minus",
	});
}

export default Component;
