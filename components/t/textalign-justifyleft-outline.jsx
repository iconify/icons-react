import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mjojm_lhm.css';
import '../../css/r/r2lylrp2r.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/c/cse3kpz6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mjojm_lhm"/><path class="r2lylrp2r"/><path class="p5yhjj79m"/><path class="cse3kpz6v"/></g>`,
		"fallback": "fmicon:textalign-justifyleft-outline",
	});
}

export default Component;
