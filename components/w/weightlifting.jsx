import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dxt4vubhn.css';
import '../../css/b/bsnm5wbyf.css';
import '../../css/n/nkor2kj_q.css';
import '../../css/n/nqc6jg92e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="dxt4vubhn"/><path class="bsnm5wbyf"/><line x1="5" x2="19" y1="5.25" y2="5.25"/><rect class="nkor2kj_q"/><rect class="nqc6jg92e"/></g>`,
		"fallback": "nodo:weightlifting",
	});
}

export default Component;
