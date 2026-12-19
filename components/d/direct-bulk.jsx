import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/f/fqfo3z1lb.css';
import '../../css/u/uzfcq4-um.css';
import '../../css/b/bvsqy9b4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="fqfo3z1lb"/><path class="uzfcq4-um"/><path class="bvsqy9b4q"/></g>`,
		"fallback": "fmicon:direct-bulk",
	});
}

export default Component;
