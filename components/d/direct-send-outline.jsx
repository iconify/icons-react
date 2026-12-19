import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lk1y0mm4f.css';
import '../../css/f/fpx4zcb4y.css';
import '../../css/b/bjyvkbolj.css';
import '../../css/p/pxk8jdbsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lk1y0mm4f"/><path class="fpx4zcb4y"/><path class="bjyvkbolj"/><path class="pxk8jdbsj"/></g>`,
		"fallback": "fmicon:direct-send-outline",
	});
}

export default Component;
