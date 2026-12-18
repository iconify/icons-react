import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ktv68h6lx.css';
import '../../css/l/lmuf-cb2a.css';
import '../../css/c/c7bo1wb4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ktv68h6lx"/><circle class="lmuf-cb2a"/><path class="c7bo1wb4p"/></g>`,
		"fallback": "nodo:emergency-exit",
	});
}

export default Component;
