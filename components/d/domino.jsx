import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wj6e-unvw.css';
import '../../css/c/c_npl4bno.css';
import '../../css/g/gx584wx1g.css';
import '../../css/b/bud_9_bew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wj6e-unvw"/><line x1="6" x2="18" y1="12" y2="12"/><circle class="c_npl4bno"/><circle class="gx584wx1g"/><circle class="bud_9_bew"/></g>`,
		"fallback": "nodo:domino",
	});
}

export default Component;
