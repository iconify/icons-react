import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rqxhcbbmz.css';
import '../../css/e/eksvmw3lk.css';
import '../../css/r/r0t85no9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rqxhcbbmz"/><path class="eksvmw3lk wm-a"/><path class="r0t85no9f"/></g>`,
		"fallback": "withicons:person-walking-duo",
	});
}

export default Component;
