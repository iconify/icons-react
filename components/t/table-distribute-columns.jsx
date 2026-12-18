import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wcfb1jwjl.css';
import '../../css/f/f9tpfackm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wcfb1jwjl"/><line x1="9" x2="9" y1="9" y2="21"/><line x1="15" x2="15" y1="9" y2="21"/><line x1="3.5" x2="20.5" y1="5" y2="5"/><path class="f9tpfackm"/><line x1="9" x2="9" y1="3.5" y2="6.5"/><line x1="15" x2="15" y1="3.5" y2="6.5"/></g>`,
		"fallback": "nodo:table-distribute-columns",
	});
}

export default Component;
