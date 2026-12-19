import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z15eqwb2b.css';
import '../../css/i/ile1xqb1x.css';
import '../../css/j/jbxlrgbvx.css';
import '../../css/c/cnsscxbal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z15eqwb2b"/><path class="ile1xqb1x"/><path class="jbxlrgbvx"/><path class="cnsscxbal"/></g>`,
		"fallback": "fmicon:element-plus-bulk",
	});
}

export default Component;
