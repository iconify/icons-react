import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kms4itytm.css';
import '../../css/k/kv-qf69_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kms4itytm"/><circle class="kv-qf69_a"/></g>`,
		"fallback": "nodo:corner-radius",
	});
}

export default Component;
