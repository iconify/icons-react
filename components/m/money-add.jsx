import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qsz7jbc9l.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/l/l0qpi1zur.css';
import '../../css/m/motyo_p-g.css';
import '../../css/m/m_gbndvsm.css';
import '../../css/w/wa-hoobin.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qsz7jbc9l"/><path class="h7wqe9wcf"/><path class="l0qpi1zur"/><path class="motyo_p-g"/><path class="m_gbndvsm"/><path class="wa-hoobin"/></g>`,
		"fallback": "fmicon:money-add",
	});
}

export default Component;
