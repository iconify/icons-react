import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fb7c6pbnp.css';
import '../../css/z/zjxaje74m.css';
import '../../css/r/rltcwwbsd.css';
import '../../css/d/dse53k6rb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fb7c6pbnp"/><path class="zjxaje74m"/><path class="rltcwwbsd"/><path class="dse53k6rb"/><path class="fb7c6pbnp"/><path class="zjxaje74m"/><path class="rltcwwbsd"/><path class="dse53k6rb"/></g>`,
		"fallback": "kineticons:component-duotone",
	});
}

export default Component;
