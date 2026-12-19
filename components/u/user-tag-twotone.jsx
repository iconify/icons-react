import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x65y9-vcm.css';
import '../../css/m/maeq2wzto.css';
import '../../css/m/mn45j1bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x65y9-vcm"/><path class="maeq2wzto"/><path class="mn45j1bmi"/></g>`,
		"fallback": "fmicon:user-tag-twotone",
	});
}

export default Component;
