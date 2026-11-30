import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b_lmneb2h.css';
import '../../css/f/fi4p5ibqo.css';
import '../../css/j/jy2u6qbys.css';
import '../../css/x/xfz980b1c.css';
import '../../css/y/yuoe_2brr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b_lmneb2h"/><path class="fi4p5ibqo"/><path class="jy2u6qbys"/><path class="xfz980b1c"/><path class="yuoe_2brr"/></g>`,
		"fallback": "kubai-line:audio-lines",
	});
}

export default Component;
