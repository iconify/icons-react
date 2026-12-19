import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k65mb5b4c.css';
import '../../css/m/mqqs0ub8e.css';
import '../../css/d/dq06218le.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k65mb5b4c"/><path class="mqqs0ub8e"/><path class="dq06218le"/></g>`,
		"fallback": "fmicon:settings-outline",
	});
}

export default Component;
