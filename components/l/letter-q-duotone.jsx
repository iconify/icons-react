import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m_ytvbbrp.css';
import '../../css/p/peq39drvq.css';
import '../../css/b/bhft51b0j.css';
import '../../css/d/dj8xu-qll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m_ytvbbrp"/><path class="peq39drvq"/><path class="bhft51b0j"/><path class="dj8xu-qll"/></g>`,
		"fallback": "kineticons:letter-q-duotone",
	});
}

export default Component;
