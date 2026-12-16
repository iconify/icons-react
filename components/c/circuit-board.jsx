import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wnxlphb_i.css';
import '../../css/g/g-dwgfajg.css';
import '../../css/s/s_u803b6t.css';
import '../../css/p/p8h_t6b5g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wnxlphb_i"/><path class="g-dwgfajg wm-shine"/><path class="s_u803b6t wm-k"/><path class="p8h_t6b5g wm-a"/></g>`,
		"fallback": "withicons-kawaii:circuit-board",
	});
}

export default Component;
