import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/udjc14p8n.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/z/zcwz-nomc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="udjc14p8n"/><circle class="k5cuun4bu"/><circle class="zcwz-nomc"/></g>`,
		"fallback": "nodo:more-horizontal",
	});
}

export default Component;
