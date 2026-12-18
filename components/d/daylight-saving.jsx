import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q1m15dbht.css';
import '../../css/c/ckh_4fbyt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="q1m15dbht"/><path class="ckh_4fbyt"/><line x1="19.75" x2="21.25" y1="12" y2="12"/><line x1="17.48" x2="18.54" y1="17.48" y2="18.54"/><line x1="12" x2="12" y1="19.75" y2="21.25"/><line x1="6.52" x2="5.46" y1="17.48" y2="18.54"/><line x1="4.25" x2="2.75" y1="12" y2="12"/><line x1="6.52" x2="5.46" y1="6.52" y2="5.46"/><line x1="12" x2="12" y1="4.25" y2="2.75"/><line x1="17.48" x2="18.54" y1="6.52" y2="5.46"/></g>`,
		"fallback": "nodo:daylight-saving",
	});
}

export default Component;
