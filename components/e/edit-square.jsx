import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mx1kezbwh.css';
import '../../css/m/moc8q4baj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mx1kezbwh"/><path class="moc8q4baj"/></g>`,
		"fallback": "nodo:edit-square",
	});
}

export default Component;
