import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o6_8v3bob.css';
import '../../css/l/l33-1r_hv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o6_8v3bob"/><rect class="l33-1r_hv"/><line x1="17.5" x2="19.25" y1="11.75" y2="11.75"/></g>`,
		"fallback": "nodo:private-jet",
	});
}

export default Component;
