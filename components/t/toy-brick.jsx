import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qcxqd0b4f.css';
import '../../css/w/w9t00eb4d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qcxqd0b4f"/><path class="w9t00eb4d"/></g>`,
		"fallback": "nodo:toy-brick",
	});
}

export default Component;
