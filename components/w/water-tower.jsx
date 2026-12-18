import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lwfmveb9y.css';
import '../../css/a/a2j_u00su.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lwfmveb9y"/><line x1="6" x2="18" y1="7" y2="7"/><path class="a2j_u00su"/><line x1="7.25" x2="16.75" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:water-tower",
	});
}

export default Component;
