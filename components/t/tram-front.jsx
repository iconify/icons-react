import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s9vd714kd.css';
import '../../css/g/g3_sqacnf.css';
import '../../css/l/l0t279b3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s9vd714kd"/><path class="g3_sqacnf wm-a"/><path class="l0t279b3q"/></g>`,
		"fallback": "withicons:tram-front",
	});
}

export default Component;
