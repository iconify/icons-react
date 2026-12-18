import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k7cf1gbgu.css';
import '../../css/e/e8h1d054y.css';
import '../../css/a/acx12869p.css';
import '../../css/o/oxmzhrf0p.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/o/o_bh6_bkp.css';
import '../../css/c/casohmb1r.css';
import '../../css/z/zi6qh7bri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="k7cf1gbgu"/><circle class="e8h1d054y"/><circle class="acx12869p"/><circle class="oxmzhrf0p"/><circle class="k5cuun4bu"/><circle class="o_bh6_bkp"/><circle class="casohmb1r"/><circle class="zi6qh7bri"/></g>`,
		"fallback": "nodo:halftone",
	});
}

export default Component;
