import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/tukcchbki.css';
import '../../css/d/dzbw2v_2n.css';
import '../../css/n/nk_-rfb2s.css';
import '../../css/m/mic9d0b1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="tukcchbki wm-deco"/><path class="dzbw2v_2n wm-deco"/><path class="nk_-rfb2s wm-k"/><path class="mic9d0b1u wm-s"/></g>`,
		"fallback": "withicons:tickets-plane-blueprint",
	});
}

export default Component;
