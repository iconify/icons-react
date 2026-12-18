import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tpqclbftg.css';
import '../../css/p/pou76_n-h.css';
import '../../css/d/drxqm4wok.css';
import '../../css/d/dq13v3w6c.css';
import '../../css/l/lsz0ozb0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tpqclbftg"/><path class="pou76_n-h"/><circle class="drxqm4wok"/><circle class="dq13v3w6c"/><path class="lsz0ozb0n"/></g>`,
		"fallback": "nodo:tiger",
	});
}

export default Component;
