import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q4n6qd29o.css';
import '../../css/b/b9x_nebfe.css';
import '../../css/c/cvk--017m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="q4n6qd29o"/><path class="b9x_nebfe"/><circle class="cvk--017m"/></g>`,
		"fallback": "nodo:thermostat",
	});
}

export default Component;
