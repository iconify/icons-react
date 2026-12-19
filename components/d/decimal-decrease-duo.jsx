import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hiljn-9nf.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iudsowf_a.css';
import '../../css/n/nneg-1bsh.css';
import '../../css/r/rzs_qcc-b.css';
import '../../css/d/dob9apdat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hiljn-9nf secondary"/><g class="dt0cm9dhy primary"><path class="iudsowf_a"/><path class="nneg-1bsh"/><path class="rzs_qcc-b"/><path class="dob9apdat"/></g>`,
		"fallback": "iconaut:decimal-decrease-duo",
	});
}

export default Component;
