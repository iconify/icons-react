import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c05bm7a3r.css';
import '../../css/b/beq_y0bgq.css';
import '../../css/u/u3-mtjbqt.css';
import '../../css/r/rj3nvnbvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="c05bm7a3r"/><circle class="beq_y0bgq"/><circle class="u3-mtjbqt"/><circle class="rj3nvnbvq"/></g>`,
		"fallback": "nodo:chart-bubble-packed",
	});
}

export default Component;
