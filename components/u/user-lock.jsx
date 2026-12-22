import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/b0ar0ubgr.css';
import '../../css/b/bhzswqeuw.css';
import '../../css/r/rmx7gdb5a.css';
import '../../css/n/nooaxjb2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="b0ar0ubgr"/><path class="bhzswqeuw"/><path class="rmx7gdb5a"/><path class="nooaxjb2r"/></g>`,
		"fallback": "matita:user-lock",
	});
}

export default Component;
