import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v5_i37edq.css';
import '../../css/u/udjc14p8n.css';
import '../../css/h/h3wl0obsm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="v5_i37edq"/><circle class="udjc14p8n"/><circle class="h3wl0obsm"/><line x1="9" x2="20" y1="6" y2="6"/><line x1="9" x2="20" y1="12" y2="12"/><line x1="9" x2="20" y1="18" y2="18"/></g>`,
		"fallback": "nodo:list-bullet",
	});
}

export default Component;
