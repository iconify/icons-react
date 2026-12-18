import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5mnrzbrw.css';
import '../../css/h/h7gbzcb2h.css';
import '../../css/t/t_xufy68k.css';
import '../../css/j/jk-g0rlzl.css';
import '../../css/g/gp1728bfr.css';
import '../../css/m/mrogdybtm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="b5mnrzbrw"/><rect class="h7gbzcb2h"/><rect class="t_xufy68k"/><rect class="jk-g0rlzl"/><rect class="gp1728bfr"/><rect class="mrogdybtm"/></g>`,
		"fallback": "nodo:layout-masonry",
	});
}

export default Component;
