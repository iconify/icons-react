import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ipavu7q9m.css';
import '../../css/v/vvqqpu1ta.css';
import '../../css/l/lljczpmgc.css';
import '../../css/n/niumdbq7j.css';
import '../../css/i/i7ymvngtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ipavu7q9m"/><path class="vvqqpu1ta"/><path class="lljczpmgc"/><path class="niumdbq7j"/><path class="i7ymvngtr"/></g>`,
		"fallback": "kineticons:lectern-duotone",
	});
}

export default Component;
