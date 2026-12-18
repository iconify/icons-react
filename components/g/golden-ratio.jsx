import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x11080lsj.css';
import '../../css/q/q2hdfa32n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="x11080lsj"/><line x1="14.25" x2="14.25" y1="6.25" y2="17.75"/><line x1="14.25" x2="21.25" y1="13.25" y2="13.25"/><path class="q2hdfa32n"/></g>`,
		"fallback": "nodo:golden-ratio",
	});
}

export default Component;
