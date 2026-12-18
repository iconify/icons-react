import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bxk58dnta.css';
import '../../css/c/c351kabhi.css';
import '../../css/u/uq79wlb_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="bxk58dnta"/><rect class="c351kabhi"/><circle class="uq79wlb_l"/><line x1="12" x2="13.5" y1="15.5" y2="14"/></g>`,
		"fallback": "nodo:multimeter",
	});
}

export default Component;
