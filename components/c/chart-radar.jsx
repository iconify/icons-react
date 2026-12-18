import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wp316mhhr.css';
import '../../css/l/l0qjpnbti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wp316mhhr"/><path class="l0qjpnbti"/><line x1="12" x2="12" y1="6" y2="3.5"/><line x1="16.33" x2="19.36" y1="9.5" y2="7.75"/><line x1="14.81" x2="19.36" y1="13.63" y2="16.25"/><line x1="12" x2="12" y1="16.75" y2="20.5"/><line x1="7.24" x2="4.64" y1="14.75" y2="16.25"/><line x1="9.4" x2="4.64" y1="10.5" y2="7.75"/></g>`,
		"fallback": "nodo:chart-radar",
	});
}

export default Component;
