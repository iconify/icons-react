import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ag-1enbvw.css';
import '../../css/e/exsh3yy9h.css';
import '../../css/f/f7l2tpb5v.css';
import '../../css/y/y5ff2ysip.css';
import '../../css/t/t7_f1lw2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ag-1enbvw"/><path class="exsh3yy9h"/><path class="f7l2tpb5v"/><path class="y5ff2ysip"/><path class="t7_f1lw2h"/></g>`,
		"fallback": "fmicon:password-check-bulk",
	});
}

export default Component;
