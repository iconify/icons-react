import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ovnbbu1_j.css';
import '../../css/n/njj_4bcir.css';
import '../../css/s/sk88orbms.css';
import '../../css/i/il2b1gbgy.css';
import '../../css/b/bdqo2bb4s.css';
import '../../css/o/op_wprl7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ovnbbu1_j"/><path class="njj_4bcir"/><path class="sk88orbms"/><path class="il2b1gbgy"/><path class="bdqo2bb4s"/><path class="op_wprl7t"/></g>`,
		"fallback": "kineticons:audio-lines",
	});
}

export default Component;
