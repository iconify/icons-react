import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pqv_tfblx.css';
import '../../css/s/sj-pz_b6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pqv_tfblx"/><path class="sj-pz_b6t"/></g>`,
		"fallback": "nodo:lips",
	});
}

export default Component;
