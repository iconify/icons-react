import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k8f-6wbsg.css';
import '../../css/o/o8c863bgq.css';
import '../../css/k/k_fnk18iw.css';
import '../../css/k/kwfn_faep.css';
import '../../css/d/d8snnh55d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="k8f-6wbsg"/><path class="o8c863bgq"/><circle class="k_fnk18iw"/><path class="kwfn_faep"/><circle class="d8snnh55d"/></g>`,
		"fallback": "nodo:yo-yo",
	});
}

export default Component;
