import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/smjj432tj.css';
import '../../css/x/xjvdi2buy.css';
import '../../css/g/ge4-jp9_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="smjj432tj"/><path class="xjvdi2buy"/><path class="ge4-jp9_l"/></g>`,
		"fallback": "fmicon:unlock-outline",
	});
}

export default Component;
