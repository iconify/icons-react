import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/f63gc9b6t.css';
import '../../css/o/o6-6vxbcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="f63gc9b6t"/><path class="o6-6vxbcf"/></g>`,
		"fallback": "matita:sun-dim",
	});
}

export default Component;
