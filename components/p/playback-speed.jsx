import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fgn6r2b2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fgn6r2b2a"/><line x1="4.5" x2="7" y1="8.5" y2="8.5"/><line x1="3" x2="7" y1="12" y2="12"/><line x1="4.5" x2="7" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:playback-speed",
	});
}

export default Component;
