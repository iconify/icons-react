import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/a3ljklbqr.css';
import '../../css/a/axwtrubaf.css';
import '../../css/i/iwzh9qanb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="a3ljklbqr"/><path class="axwtrubaf"/><path class="iwzh9qanb"/></g>`,
		"fallback": "matita:folder-up",
	});
}

export default Component;
