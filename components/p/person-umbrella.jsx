import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ep2l--bqe.css';
import '../../css/o/o1ytxaclq.css';
import '../../css/r/rp39jcb2c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ep2l--bqe"/><circle class="o1ytxaclq"/><path class="rp39jcb2c"/></g>`,
		"fallback": "nodo:person-umbrella",
	});
}

export default Component;
