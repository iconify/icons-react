import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t8dqnabjw.css';
import '../../css/q/qt1purb2v.css';
import '../../css/p/p84prgbtw.css';
import '../../css/v/vj_iroiee.css';
import '../../css/r/rnhh3_wki.css';
import '../../css/d/deerzsbja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t8dqnabjw"/><path class="qt1purb2v"/><path class="p84prgbtw"/><path class="vj_iroiee"/><path class="rnhh3_wki"/><path class="deerzsbja"/></g>`,
		"fallback": "kineticons:arrow-up-from-dot-duotone",
	});
}

export default Component;
