import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/m6yiq15at.css';
import '../../css/t/tiip0wb5h.css';
import '../../css/u/uw3-is6go.css';
import '../../css/j/jlw0pb0nv.css';
import '../../css/s/sdd67rb-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="m6yiq15at"/><path class="tiip0wb5h"/><path class="uw3-is6go"/><path class="jlw0pb0nv"/><path class="sdd67rb-y"/></g>`,
		"fallback": "matita:git-branch-minus",
	});
}

export default Component;
