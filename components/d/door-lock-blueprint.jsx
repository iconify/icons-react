import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/a/a691thbln.css';
import '../../css/m/mjb5_0b-q.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/p/p1bb1rbqx.css';
import '../../css/n/n_h7wjo6c.css';
import '../../css/w/w_5vgactg.css';
import '../../css/h/hoznpptjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="a691thbln wm-deco"/><path class="mjb5_0b-q wm-deco"/><path class="vze4wuf6n wm-deco"/><path class="p1bb1rbqx wm-k"/><path class="n_h7wjo6c wm-a"/><path class="w_5vgactg wm-s"/><path class="hoznpptjw wm-k"/></g>`,
		"fallback": "withicons:door-lock-blueprint",
	});
}

export default Component;
