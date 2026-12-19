import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p3810kbpt.css';
import '../../css/g/g0hvv0b5g.css';
import '../../css/g/g4o_9sb1o.css';
import '../../css/i/i75o971al.css';
import '../../css/o/o3nqpwb5n.css';
import '../../css/d/dflxlyb_g.css';
import '../../css/u/u7w4hybiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p3810kbpt"/><path class="g0hvv0b5g"/><path class="g4o_9sb1o"/><path class="i75o971al"/><path class="o3nqpwb5n"/><path class="dflxlyb_g"/><path class="u7w4hybiw"/></g>`,
		"fallback": "fmicon:printer-slash-outline",
	});
}

export default Component;
