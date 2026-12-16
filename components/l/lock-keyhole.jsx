import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cj5vslb_x.css';
import '../../css/j/jhngfddxn.css';
import '../../css/v/vmid3ac6z.css';
import '../../css/k/k_lyo2r1p.css';
import '../../css/u/ugzrm7bka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="cj5vslb_x"/><path class="jhngfddxn wm-shine"/><path class="vmid3ac6z wm-k"/><path class="k_lyo2r1p wm-a"/><path class="ugzrm7bka wm-deco"/></g>`,
		"fallback": "withicons-kawaii:lock-keyhole",
	});
}

export default Component;
