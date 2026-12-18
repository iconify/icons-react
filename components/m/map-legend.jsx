import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dau6xu-gm.css';
import '../../css/n/na36gqbvt.css';
import '../../css/t/t52m5hboi.css';
import '../../css/o/ofxol_b5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dau6xu-gm"/><circle class="na36gqbvt"/><rect class="t52m5hboi"/><circle class="ofxol_b5j"/><line x1="11.5" x2="17" y1="8" y2="8"/><line x1="11.5" x2="17" y1="12" y2="12"/><line x1="11.5" x2="15" y1="16" y2="16"/></g>`,
		"fallback": "nodo:map-legend",
	});
}

export default Component;
