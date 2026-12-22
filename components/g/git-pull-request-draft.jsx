import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/fudxleblz.css';
import '../../css/j/ji_kpbc0c.css';
import '../../css/l/lgc8ahbhf.css';
import '../../css/m/m6cj1f41l.css';
import '../../css/b/bti2r1vqo.css';
import '../../css/h/h_cbj_ofq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="fudxleblz"/><path class="ji_kpbc0c"/><path class="lgc8ahbhf"/><path class="m6cj1f41l"/><path class="bti2r1vqo"/><path class="h_cbj_ofq"/></g>`,
		"fallback": "matita:git-pull-request-draft",
	});
}

export default Component;
