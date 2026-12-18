import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tfsn1l0mu.css';
import '../../css/w/woq4hepxe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tfsn1l0mu"/><path class="woq4hepxe"/><line x1="12" x2="12" y1="17.5" y2="21"/><line x1="2.75" x2="7" y1="21" y2="21"/><line x1="17" x2="21.25" y1="21" y2="21"/></g>`,
		"fallback": "nodo:tunnel",
	});
}

export default Component;
