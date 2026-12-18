import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lz_4x6biv.css';
import '../../css/n/ngh2l6b_n.css';
import '../../css/k/kji2bhbmy.css';
import '../../css/r/rqnq57ujo.css';
import '../../css/d/dqy_jiu1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="lz_4x6biv"/><path class="ngh2l6b_n"/><circle class="kji2bhbmy"/><circle class="rqnq57ujo"/><path class="dqy_jiu1u"/><line x1="10.5" x2="10.75" y1="15.72" y2="17.5"/><line x1="13.5" x2="13.25" y1="15.72" y2="17.5"/></g>`,
		"fallback": "nodo:vampire",
	});
}

export default Component;
