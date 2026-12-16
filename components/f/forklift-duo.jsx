import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ajgdvbcwp.css';
import '../../css/s/stnfwhexn.css';
import '../../css/f/f1vpsbbll.css';
import '../../css/y/y0vvatb-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ajgdvbcwp"/><path class="stnfwhexn wm-a"/><path class="f1vpsbbll"/><path class="wm-a y0vvatb-r"/></g>`,
		"fallback": "withicons:forklift-duo",
	});
}

export default Component;
