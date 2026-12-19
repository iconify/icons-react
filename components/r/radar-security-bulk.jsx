import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vqze9-b7v.css';
import '../../css/c/c9tr_cb-e.css';
import '../../css/o/o409-cuap.css';
import '../../css/h/hks42qy4u.css';
import '../../css/c/ca7wfuguu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vqze9-b7v"/><path class="c9tr_cb-e"/><path class="o409-cuap"/><path class="hks42qy4u"/><path class="ca7wfuguu"/></g>`,
		"fallback": "fmicon:radar-security-bulk",
	});
}

export default Component;
