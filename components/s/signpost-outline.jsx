import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x6g12wbsa.css';
import '../../css/w/whno-mbvl.css';
import '../../css/w/wnxmo9b8x.css';
import '../../css/a/axpk68-xk.css';
import '../../css/c/cfcaosbqc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x6g12wbsa"/><path class="whno-mbvl"/><path class="wnxmo9b8x"/><path class="axpk68-xk"/><path class="cfcaosbqc"/></g>`,
		"fallback": "fmicon:signpost-outline",
	});
}

export default Component;
