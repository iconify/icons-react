import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tvan5hfug.css';
import '../../css/z/zvru-z-5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4" x2="4" y1="5.75" y2="21"/><line x1="20" x2="20" y1="5.75" y2="21"/><circle class="tvan5hfug"/><circle class="zvru-z-5n"/><line x1="4" x2="20" y1="8.5" y2="8.5"/><line x1="4" x2="20" y1="16.5" y2="16.5"/><line x1="8" x2="8" y1="8.5" y2="16.5"/><line x1="12" x2="12" y1="8.5" y2="16.5"/><line x1="16" x2="16" y1="8.5" y2="16.5"/></g>`,
		"fallback": "nodo:crib",
	});
}

export default Component;
