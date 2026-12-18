import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f85g5ccgp.css';
import '../../css/x/x01twl7gd.css';
import '../../css/f/f19t7-6vf.css';
import '../../css/z/zcwz-nomc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f85g5ccgp"/><rect class="x01twl7gd"/><line x1="9" x2="14" y1="12" y2="12"/><circle class="f19t7-6vf"/><circle class="zcwz-nomc"/></g>`,
		"fallback": "nodo:belt",
	});
}

export default Component;
