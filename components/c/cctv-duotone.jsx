import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aew6eellw.css';
import '../../css/o/oqdvbnbav.css';
import '../../css/h/h3nzbxbbp.css';
import '../../css/g/gflairbtv.css';
import '../../css/m/m5a5tobhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aew6eellw"/><path class="oqdvbnbav"/><path class="aew6eellw"/><path class="h3nzbxbbp"/><path class="gflairbtv"/><path class="m5a5tobhk"/></g>`,
		"fallback": "kineticons:cctv-duotone",
	});
}

export default Component;
