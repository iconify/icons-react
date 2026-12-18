import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/frwdkobsp.css';
import '../../css/d/dm9s0mvfb.css';
import '../../css/w/w5gt54b4h.css';
import '../../css/s/sdt--dfij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="frwdkobsp"/><circle class="dm9s0mvfb"/><path class="w5gt54b4h"/><line x1="15.5" x2="15.5" y1="11" y2="7.5"/><circle class="sdt--dfij"/></g>`,
		"fallback": "nodo:tractor",
	});
}

export default Component;
