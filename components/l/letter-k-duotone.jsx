import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jftamvbib.css';
import '../../css/y/y_v-gb3mf.css';
import '../../css/h/hrfr-ccon.css';
import '../../css/f/fnd7xmjvk.css';
import '../../css/i/i4qhi8b3h.css';
import '../../css/w/wo23ajbmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jftamvbib"/><path class="y_v-gb3mf"/><path class="hrfr-ccon"/><path class="fnd7xmjvk"/><path class="i4qhi8b3h"/><path class="wo23ajbmh"/></g>`,
		"fallback": "kineticons:letter-k-duotone",
	});
}

export default Component;
