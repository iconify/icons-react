import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t_yu5__px.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="t_yu5__px"/><line x1="5.5" x2="19.5" y1="9" y2="4"/><line x1="3" x2="21" y1="13.5" y2="13.5"/><line x1="10" x2="14" y1="16.75" y2="16.75"/><line x1="15" x2="18" y1="11.25" y2="11.25"/></g>`,
		"fallback": "nodo:photocopier",
	});
}

export default Component;
