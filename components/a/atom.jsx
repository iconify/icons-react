import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ik2lobbsh.css';
import '../../css/d/des_ht_ml.css';
import '../../css/w/w6c2sfbdm.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ik2lobbsh"/><path class="des_ht_ml"/><path class="w6c2sfbdm"/><circle class="k5cuun4bu"/></g>`,
		"fallback": "nodo:atom",
	});
}

export default Component;
