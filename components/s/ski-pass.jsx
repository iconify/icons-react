import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4q27ebet.css';
import '../../css/t/t88z8mbby.css';
import '../../css/w/w8-r6rb_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="t4q27ebet"/><circle class="t88z8mbby"/><line x1="12" x2="12" y1="6.25" y2="8.5"/><path class="w8-r6rb_z"/></g>`,
		"fallback": "nodo:ski-pass",
	});
}

export default Component;
