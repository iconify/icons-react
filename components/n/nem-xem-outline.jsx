import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g-wdzxl3x.css';
import '../../css/v/v42zpuq6g.css';
import '../../css/v/vr3cakb4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g-wdzxl3x"/><path class="v42zpuq6g"/><path class="vr3cakb4q"/></g>`,
		"fallback": "fmicon:nem-xem-outline",
	});
}

export default Component;
