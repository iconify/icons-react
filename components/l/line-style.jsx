import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xlp8zrp9z.css';
import '../../css/n/nuz6-76is.css';
import '../../css/l/lpr9ixt6i.css';
import '../../css/d/d223d_x9q.css';
import '../../css/r/rkhcgsbdl.css';
import '../../css/j/jmtye6taq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xlp8zrp9z"/><path class="nuz6-76is"/><path class="lpr9ixt6i"/><path class="d223d_x9q"/><path class="rkhcgsbdl"/><path class="jmtye6taq"/></g>`,
		"fallback": "kineticons:line-style",
	});
}

export default Component;
