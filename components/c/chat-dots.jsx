import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifmfo8sqo.css';
import '../../css/h/hypwe_bgq.css';
import '../../css/i/ifcpuccgr.css';
import '../../css/l/l_d16h8qe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ifmfo8sqo"/><circle class="hypwe_bgq"/><circle class="ifcpuccgr"/><circle class="l_d16h8qe"/></g>`,
		"fallback": "nodo:chat-dots",
	});
}

export default Component;
