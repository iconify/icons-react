import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l7sjsobyq.css';
import '../../css/a/aqntzii0e.css';
import '../../css/c/c9qlw992n.css';
import '../../css/z/zpux6s2sr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l7sjsobyq"/><path class="aqntzii0e"/><path class="c9qlw992n"/><path class="zpux6s2sr"/></g>`,
		"fallback": "kineticons:saudi-riyal",
	});
}

export default Component;
