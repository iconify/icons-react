import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/l/l6ftnfdib.css';
import '../../css/i/i33lhti_c.css';
import '../../css/a/ae5hwbcwp.css';
import '../../css/c/cn9id3bhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="l6ftnfdib"/><path class="i33lhti_c"/><path class="ae5hwbcwp"/><path class="cn9id3bhc"/></g>`,
		"fallback": "fmicon:alarm-outline",
	});
}

export default Component;
