import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/ewg54f7ak.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/u/u6x_b63-m.css';
import '../../css/h/h-vi4fbem.css';
import '../../css/h/h97q2qb0d.css';
import '../../css/x/xyn7cmbcd.css';
import '../../css/q/qe6ivpbpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="ewg54f7ak wm-deco"/><path class="vze4wuf6n wm-deco"/><path class="u6x_b63-m wm-k"/><path class="h-vi4fbem wm-a"/><path class="h97q2qb0d wm-s"/><path class="wm-k xyn7cmbcd"/><path class="qe6ivpbpt wm-a"/></g>`,
		"fallback": "withicons:image-play-blueprint",
	});
}

export default Component;
