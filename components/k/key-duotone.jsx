import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vz6fjobjq.css';
import '../../css/k/kk53s4pvr.css';
import '../../css/o/ofmlvmybj.css';
import '../../css/x/x639b9b7c.css';
import '../../css/q/q_fd6bdrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vz6fjobjq"/><path class="kk53s4pvr"/></g><path class="ofmlvmybj"/><path class="x639b9b7c"/><path class="q_fd6bdrx"/></g>`,
		"fallback": "fmicon:key-duotone",
	});
}

export default Component;
