import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c05bm7a3r.css';
import '../../css/v/v7was8bsm.css';
import '../../css/l/l_39uob3r.css';
import '../../css/q/q1w27ebwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="c05bm7a3r"/><circle class="v7was8bsm"/><path class="l_39uob3r"/><line x1="2.75" x2="15.25" y1="20.5" y2="20.5"/><line x1="14.5" x2="14.5" y1="10.5" y2="14.5"/><path class="q1w27ebwc"/></g>`,
		"fallback": "nodo:winch",
	});
}

export default Component;
