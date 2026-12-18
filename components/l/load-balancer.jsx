import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ra06ugb2w.css';
import '../../css/r/roppwn1ta.css';
import '../../css/q/q7b317bvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ra06ugb2w"/><line x1="8.25" x2="20.5" y1="12" y2="12"/><path class="roppwn1ta"/><path class="q7b317bvw"/></g>`,
		"fallback": "nodo:load-balancer",
	});
}

export default Component;
