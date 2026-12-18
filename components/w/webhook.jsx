import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aoe6evbes.css';
import '../../css/p/p6it_drah.css';
import '../../css/t/tvj9lpkdj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="aoe6evbes"/><path class="p6it_drah"/><path class="tvj9lpkdj"/></g>`,
		"fallback": "nodo:webhook",
	});
}

export default Component;
