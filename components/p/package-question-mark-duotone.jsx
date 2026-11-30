import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r6eajib5m.css';
import '../../css/g/gd90cib8o.css';
import '../../css/p/peqanx8ao.css';
import '../../css/g/gq9resb7u.css';
import '../../css/s/s1x6cxbhc.css';
import '../../css/j/j2ep0nxjq.css';
import '../../css/w/wt3ptyb5g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r6eajib5m"/><path class="gd90cib8o"/><path class="peqanx8ao"/><path class="gq9resb7u"/><path class="s1x6cxbhc"/><path class="j2ep0nxjq"/><path class="wt3ptyb5g"/></g>`,
		"fallback": "kineticons:package-question-mark-duotone",
	});
}

export default Component;
