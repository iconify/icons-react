import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ntm01hx3v.css';
import '../../css/s/sto1r08bg.css';
import '../../css/r/rb4sitktk.css';
import '../../css/e/enlh7y5nk.css';
import '../../css/n/nsgppkbht.css';
import '../../css/t/tqur9fx1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ntm01hx3v"/><path class="sto1r08bg"/><circle class="rb4sitktk"/><circle class="enlh7y5nk"/><circle class="nsgppkbht"/><path class="tqur9fx1f"/><line x1="2.75" x2="21.25" y1="20" y2="20"/></g>`,
		"fallback": "nodo:classroom",
	});
}

export default Component;
