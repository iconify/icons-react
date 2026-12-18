import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s31wnlbja.css';
import '../../css/s/shwrp3b0k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="s31wnlbja"/><path class="shwrp3b0k"/><line x1="6.5" x2="17.5" y1="20.5" y2="20.5"/><line x1="8.5" x2="15.5" y1="7" y2="7"/><line x1="8.5" x2="12.5" y1="10" y2="10"/></g>`,
		"fallback": "nodo:kiosk",
	});
}

export default Component;
