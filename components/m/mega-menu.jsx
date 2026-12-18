import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gr2p83bxe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="8" y1="4" y2="4"/><line x1="11.5" x2="16" y1="4" y2="4"/><rect class="gr2p83bxe"/><line x1="6" x2="8" y1="12" y2="12"/><line x1="11" x2="13" y1="12" y2="12"/><line x1="16" x2="18" y1="12" y2="12"/><line x1="6" x2="8" y1="16.5" y2="16.5"/><line x1="11" x2="13" y1="16.5" y2="16.5"/><line x1="16" x2="18" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:mega-menu",
	});
}

export default Component;
