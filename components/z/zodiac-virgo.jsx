import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j_v5ttqwr.css';
import '../../css/r/rwyw3bb8e.css';
import '../../css/m/mqmcnybfg.css';
import '../../css/o/ou5fa7bzq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j_v5ttqwr"/><path class="rwyw3bb8e"/><path class="mqmcnybfg"/><path class="ou5fa7bzq"/></g>`,
		"fallback": "kineticons:zodiac-virgo",
	});
}

export default Component;
