import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/db4n6fw1g.css';
import '../../css/i/i95wzknpg.css';
import '../../css/m/ml8wdibqe.css';
import '../../css/d/d67f0gb-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="db4n6fw1g"/><line x1="7.5" x2="20.5" y1="5.5" y2="5.5"/><circle class="i95wzknpg"/><line x1="7.5" x2="20.5" y1="11" y2="11"/><circle class="ml8wdibqe"/><path class="d67f0gb-o"/></g>`,
		"fallback": "nodo:access-log",
	});
}

export default Component;
