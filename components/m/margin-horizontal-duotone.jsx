import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/s/si1p-b0_j.css';
import '../../css/f/fhbl5kbmk.css';
import '../../css/u/uw5kuce7r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="si1p-b0_j"/><path class="fhbl5kbmk"/><path class="uw5kuce7r"/></g>`,
		"fallback": "kineticons:margin-horizontal-duotone",
	});
}

export default Component;
