import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ah1iiubfc.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/m/m2asvlk0h.css';
import '../../css/r/rzb8izb8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ah1iiubfc"/><path class="boz1ay-3b"/><path class="m2asvlk0h"/><path class="rzb8izb8n"/></g>`,
		"fallback": "kineticons:file-chart-pie",
	});
}

export default Component;
