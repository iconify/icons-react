import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f_rkk27-b.css';
import '../../css/y/ya68wcbto.css';
import '../../css/a/a-azbxbsw.css';
import '../../css/r/rc_hyx2hw.css';
import '../../css/p/p0y3dzbeu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f_rkk27-b"/><path class="ya68wcbto"/><path class="a-azbxbsw"/><path class="rc_hyx2hw"/><path class="p0y3dzbeu"/></g>`,
		"fallback": "kubai-line:diagram-flow-horizontal",
	});
}

export default Component;
