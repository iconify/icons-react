import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zu01cacip.css';
import '../../css/g/g-ypaccbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zu01cacip"/><line x1="12" x2="12" y1="10.5" y2="3.5"/><path class="g-ypaccbx"/></g>`,
		"fallback": "nodo:outbox-alert",
	});
}

export default Component;
