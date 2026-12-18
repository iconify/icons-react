import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gv4v5bc5j.css';
import '../../css/c/cdfaqib5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gv4v5bc5j"/><line x1="14.5" x2="16.5" y1="6.5" y2="6.5"/><line x1="14.5" x2="16.5" y1="10" y2="10"/><path class="cdfaqib5w"/><line x1="3" x2="21" y1="20.5" y2="20.5"/><line x1="7" x2="7" y1="4" y2="11"/><line x1="3.97" x2="10.03" y1="5.75" y2="9.25"/><line x1="3.97" x2="10.03" y1="9.25" y2="5.75"/></g>`,
		"fallback": "nodo:snow-depth",
	});
}

export default Component;
