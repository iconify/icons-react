import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k8n8s4vni.css';
import '../../css/q/qd39h_brs.css';
import '../../css/v/vdcnohbxs.css';
import '../../css/f/fq65xjtvo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k8n8s4vni"/><path class="qd39h_brs"/><path class="vdcnohbxs"/><path class="fq65xjtvo"/></g>`,
		"fallback": "fmicon:heart-edit-broken",
	});
}

export default Component;
