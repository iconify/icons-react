import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lhbuljbii.css';
import '../../css/b/bxhx4bb_c.css';
import '../../css/d/d74r-bzxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="lhbuljbii"/><circle class="bxhx4bb_c"/><path class="d74r-bzxf"/></g>`,
		"fallback": "nodo:cherry",
	});
}

export default Component;
