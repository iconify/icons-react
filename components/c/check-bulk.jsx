import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ag-1enbvw.css';
import '../../css/w/wr232yb7i.css';
import '../../css/f/f7l2tpb5v.css';
import '../../css/r/r0ucq9bxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ag-1enbvw"/><path class="wr232yb7i"/><path class="f7l2tpb5v"/><path class="r0ucq9bxk"/></g>`,
		"fallback": "fmicon:check-bulk",
	});
}

export default Component;
