import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iuq563b-u.css';
import '../../css/m/myxa89bvk.css';
import '../../css/r/r52jolbzm.css';
import '../../css/m/mjyyd3bce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="iuq563b-u wm-k"/><path class="myxa89bvk wm-a"/><path class="r52jolbzm wm-k"/><circle class="mjyyd3bce wm-k"/></g>`,
		"fallback": "withicons:vacuum-duo",
	});
}

export default Component;
