import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/w7vccwrcz.css';
import '../../css/e/ec8gv9wfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="w7vccwrcz"/><path class="ec8gv9wfe"/></g>`,
		"fallback": "matita:check-check",
	});
}

export default Component;
