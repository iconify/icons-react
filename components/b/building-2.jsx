import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qbpaiv9lr.css';
import '../../css/x/x17x2zbqk.css';
import '../../css/m/mjkjm1lyg.css';
import '../../css/q/q_9x-vbeu.css';
import '../../css/v/v3mvaeukh.css';
import '../../css/v/vzqnbjbdm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qbpaiv9lr"/><path class="x17x2zbqk"/><path class="mjkjm1lyg"/><path class="q_9x-vbeu"/><path class="v3mvaeukh"/><path class="vzqnbjbdm"/></g>`,
		"fallback": "matita:building-2",
	});
}

export default Component;
