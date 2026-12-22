import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/x9l_b-b0h.css';
import '../../css/y/yiqu-pbcs.css';
import '../../css/p/pfwiwtc2t.css';
import '../../css/z/z3boeubnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="x9l_b-b0h"/><path class="yiqu-pbcs"/><path class="pfwiwtc2t"/><path class="z3boeubnq"/></g>`,
		"fallback": "matita:shrink",
	});
}

export default Component;
