import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1aoq3ffe.css';
import '../../css/a/a9h7avnrx.css';
import '../../css/g/gb9lx8-ir.css';
import '../../css/s/s_o871b1c.css';
import '../../css/a/aybl4abux.css';
import '../../css/g/gym7mjb4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="k1aoq3ffe"/><path class="a9h7avnrx"/><path class="gb9lx8-ir"/><circle class="s_o871b1c"/><circle class="aybl4abux"/><circle class="gym7mjb4y"/></g>`,
		"fallback": "nodo:teddy-bear",
	});
}

export default Component;
