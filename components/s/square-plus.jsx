import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/r/rydnwl0ep.css';
import '../../css/d/dfasy3bvn.css';
import '../../css/j/jlrledbzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="rydnwl0ep"/><path class="dfasy3bvn"/><path class="jlrledbzv"/></g>`,
		"fallback": "matita:square-plus",
	});
}

export default Component;
