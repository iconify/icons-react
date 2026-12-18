import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x1evjmb5x.css';
import '../../css/g/gkvi198sw.css';
import '../../css/e/evyb_jbbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x1evjmb5x"/><rect class="gkvi198sw"/><path class="evyb_jbbq"/><line x1="10.5" x2="6.5" y1="16.25" y2="16.25"/></g>`,
		"fallback": "nodo:bunsen-burner",
	});
}

export default Component;
