import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dglxf22dq.css';
import '../../css/q/q-i293b5l.css';
import '../../css/y/yvnojpxnj.css';
import '../../css/d/dznv025mt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dglxf22dq"/><path class="q-i293b5l"/><path class="yvnojpxnj"/><path class="dznv025mt"/></g>`,
		"fallback": "kineticons:beaker-duotone",
	});
}

export default Component;
