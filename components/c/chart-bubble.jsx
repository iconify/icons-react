import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p0annkkat.css';
import '../../css/j/j3680mbjf.css';
import '../../css/w/wx5xgen5g.css';
import '../../css/b/b4sb7p41d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="p0annkkat"/><path class="j3680mbjf"/><path class="wx5xgen5g"/><path class="b4sb7p41d"/></g>`,
		"fallback": "kubai-line:chart-bubble",
	});
}

export default Component;
