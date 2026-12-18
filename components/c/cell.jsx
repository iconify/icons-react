import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yb1nd0rqh.css';
import '../../css/g/gng16057j.css';
import '../../css/x/x3ro3ibxg.css';
import '../../css/d/du6g_lbnd.css';
import '../../css/r/r5cju3b4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yb1nd0rqh"/><circle class="gng16057j"/><circle class="x3ro3ibxg"/><circle class="du6g_lbnd"/><circle class="r5cju3b4s"/><line x1="15.75" x2="17.5" y1="16" y2="14.75"/></g>`,
		"fallback": "nodo:cell",
	});
}

export default Component;
