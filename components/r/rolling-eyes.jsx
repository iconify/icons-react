import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/v/vb3xcbkdm.css';
import '../../css/r/rdnycwecg.css';
import '../../css/o/ouc_qib4r.css';
import '../../css/v/vr_kgle1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="vb3xcbkdm"/><circle class="rdnycwecg"/><circle class="ouc_qib4r"/><circle class="vr_kgle1x"/><line x1="9.5" x2="14.5" y1="16" y2="16"/></g>`,
		"fallback": "nodo:rolling-eyes",
	});
}

export default Component;
