import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oqn66uy5y.css';
import '../../css/r/rvmgrt55m.css';
import '../../css/b/bin_jfb9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oqn66uy5y"/><rect class="rvmgrt55m"/><path class="bin_jfb9p"/><line x1="8.5" x2="10.5" y1="12.5" y2="12.5"/><line x1="8.5" x2="10.5" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:baby-bottle",
	});
}

export default Component;
