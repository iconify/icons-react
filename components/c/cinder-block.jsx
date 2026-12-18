import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1d--4b7f.css';
import '../../css/h/hqc2j4bqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k1d--4b7f"/><path class="hqc2j4bqb"/></g>`,
		"fallback": "nodo:cinder-block",
	});
}

export default Component;
