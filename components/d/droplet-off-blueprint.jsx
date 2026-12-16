import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/a/a92mxccrf.css';
import '../../css/n/nip8kwy2i.css';
import '../../css/l/lms788e_a.css';
import '../../css/b/b83hx2bbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="a92mxccrf wm-deco"/><path class="nip8kwy2i wm-deco"/><path class="lms788e_a wm-k"/><path class="b83hx2bbd wm-s"/></g>`,
		"fallback": "withicons:droplet-off-blueprint",
	});
}

export default Component;
