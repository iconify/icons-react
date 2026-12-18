import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aoe6evbes.css';
import '../../css/n/nxb-_234t.css';
import '../../css/t/tvj9lpkdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="aoe6evbes"/><path class="nxb-_234t"/><path class="tvj9lpkdj"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:webhook-off",
	});
}

export default Component;
