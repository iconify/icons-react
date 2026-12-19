import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h91ih1xvj.css';
import '../../css/u/uuk-cabfr.css';
import '../../css/l/lp_adybjq.css';
import '../../css/p/pnb7vmdhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h91ih1xvj"/><path class="uuk-cabfr"/><path class="lp_adybjq"/><path class="pnb7vmdhc"/></g>`,
		"fallback": "fmicon:convertshape-2-outline",
	});
}

export default Component;
