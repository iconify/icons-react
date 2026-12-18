import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifmfo8sqo.css';
import '../../css/e/ew-o0q1_e.css';
import '../../css/d/d_kfgziwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ifmfo8sqo"/><line x1="12" x2="12" y1="6.25" y2="8"/><line x1="8" x2="16" y1="8" y2="8"/><path class="ew-o0q1_e"/><path class="d_kfgziwt"/></g>`,
		"fallback": "nodo:chat-translate",
	});
}

export default Component;
