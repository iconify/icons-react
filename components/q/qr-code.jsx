import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yu5wwcbiv.css';
import '../../css/a/a04dhk8pr.css';
import '../../css/e/e1t610zmq.css';
import '../../css/c/cxgg05doy.css';
import '../../css/p/p_g8fqbmm.css';
import '../../css/w/wsldp1bdm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yu5wwcbiv"/><path class="a04dhk8pr"/><path class="e1t610zmq"/><path class="cxgg05doy"/><path class="p_g8fqbmm"/><path class="wsldp1bdm"/></g>`,
		"fallback": "kubai-line:qr-code",
	});
}

export default Component;
