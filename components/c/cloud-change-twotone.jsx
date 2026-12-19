import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/idtrd_--x.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/g/ghas9qadp.css';
import '../../css/s/srmdw2vfw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="idtrd_--x"/><g class="n52mgrb1s"><path class="ghas9qadp"/><path class="srmdw2vfw"/></g></g>`,
		"fallback": "fmicon:cloud-change-twotone",
	});
}

export default Component;
