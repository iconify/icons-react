import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p1hy5ojnw.css';
import '../../css/w/wpx2c3m-c.css';
import '../../css/j/j6trv5bwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="p1hy5ojnw"/><path class="wpx2c3m-c"/><path class="j6trv5bwz"/></g>`,
		"fallback": "withicons:arrow-big-left-sketch",
	});
}

export default Component;
