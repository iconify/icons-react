import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vhyw010zs.css';
import '../../css/p/piytpub4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="6" y2="6"/><line x1="3.5" x2="8" y1="12" y2="12"/><rect class="vhyw010zs"/><rect class="piytpub4x"/><line x1="15.5" x2="20.5" y1="18" y2="18"/></g>`,
		"fallback": "nodo:redact",
	});
}

export default Component;
