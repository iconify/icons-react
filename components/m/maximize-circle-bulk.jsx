import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d765t5pew.css';
import '../../css/a/aad6y7bzk.css';
import '../../css/q/qkj1ntbor.css';
import '../../css/q/qawax2b6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d765t5pew"/><path class="aad6y7bzk"/><path class="qkj1ntbor"/><path class="qawax2b6m"/></g>`,
		"fallback": "fmicon:maximize-circle-bulk",
	});
}

export default Component;
