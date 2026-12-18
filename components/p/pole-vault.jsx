import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rusghr2cp.css';
import '../../css/p/p4fn83b_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="rusghr2cp"/><path class="p4fn83b_v"/><line x1="13" x2="21.25" y1="14" y2="14"/><line x1="20" x2="20" y1="14" y2="20.75"/></g>`,
		"fallback": "nodo:pole-vault",
	});
}

export default Component;
