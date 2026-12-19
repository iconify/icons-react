import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v6so0ybxe.css';
import '../../css/g/gbcaoshfv.css';
import '../../css/c/cqj0owceq.css';
import '../../css/r/r0kpple2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v6so0ybxe"/><path class="gbcaoshfv"/><path class="cqj0owceq"/><path class="r0kpple2v"/></g>`,
		"fallback": "fmicon:polyswarm-nct-outline",
	});
}

export default Component;
