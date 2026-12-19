import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bi02zsbbm.css';
import '../../css/q/qn1w2fbmx.css';
import '../../css/q/q7eb8xe5q.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bi02zsbbm"/><path class="qn1w2fbmx"/><path class="q7eb8xe5q"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:nebulas-nas-outline",
	});
}

export default Component;
