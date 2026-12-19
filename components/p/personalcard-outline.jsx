import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t2asm5_5c.css';
import '../../css/c/c4-06jbcj.css';
import '../../css/r/r96k98b7d.css';
import '../../css/h/hr5p3dbau.css';
import '../../css/g/gknbqibxs.css';
import '../../css/y/yrtl-nrjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t2asm5_5c"/><path class="c4-06jbcj"/><path class="r96k98b7d"/><path class="hr5p3dbau"/><path class="gknbqibxs"/><path class="yrtl-nrjt"/></g>`,
		"fallback": "fmicon:personalcard-outline",
	});
}

export default Component;
