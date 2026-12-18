import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xvy6rjb2u.css';
import '../../css/l/lrox-ybgd.css';
import '../../css/n/nmrv-sbey.css';
import '../../css/k/klqdiac5b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xvy6rjb2u"/><path class="lrox-ybgd"/><path class="nmrv-sbey"/><path class="klqdiac5b"/></g>`,
		"fallback": "kubai-line:server-nas",
	});
}

export default Component;
