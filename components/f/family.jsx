import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m9s-qg4op.css';
import '../../css/n/nue4381qy.css';
import '../../css/l/l5o_4r_st.css';
import '../../css/o/o1ytxaclq.css';
import '../../css/u/uakaqc0iv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m9s-qg4op"/><circle class="nue4381qy"/><path class="l5o_4r_st"/><circle class="o1ytxaclq"/><path class="uakaqc0iv"/></g>`,
		"fallback": "nodo:family",
	});
}

export default Component;
