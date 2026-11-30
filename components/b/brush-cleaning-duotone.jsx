import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/igry1hp8g.css';
import '../../css/d/dv2_6evyg.css';
import '../../css/t/tb1zwba-n.css';
import '../../css/z/z9aydpbtk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="igry1hp8g"/><path class="dv2_6evyg"/><path class="tb1zwba-n"/><path class="igry1hp8g"/><path class="z9aydpbtk"/></g>`,
		"fallback": "kineticons:brush-cleaning-duotone",
	});
}

export default Component;
