import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o76dtdb2y.css';
import '../../css/x/xkve_acdr.css';
import '../../css/b/b9pgbwb8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o76dtdb2y"/><path class="xkve_acdr"/><rect class="b9pgbwb8f"/></g>`,
		"fallback": "nodo:seek-forward",
	});
}

export default Component;
