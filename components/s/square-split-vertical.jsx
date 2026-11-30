import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/z/ztp2y71qy.css';
import '../../css/l/l5gxio2dt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x26a8iq1c"/><path class="ztp2y71qy"/><path class="l5gxio2dt"/></g>`,
		"fallback": "kineticons:square-split-vertical",
	});
}

export default Component;
