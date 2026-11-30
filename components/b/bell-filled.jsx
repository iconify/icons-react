import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tox13-tcb.css';
import '../../css/z/z8zplwbdy.css';
import '../../css/d/d-x0w88do.css';
import '../../css/g/gx48f1hwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tox13-tcb"/><path class="z8zplwbdy"/><path class="d-x0w88do"/><path class="gx48f1hwz"/></g>`,
		"fallback": "kineticons:bell-filled",
	});
}

export default Component;
