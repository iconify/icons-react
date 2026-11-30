import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lnyhkdmbk.css';
import '../../css/k/k_cx7sb0x.css';
import '../../css/l/lz5bzhbjy.css';
import '../../css/i/izou83f4e.css';
import '../../css/o/ojhb_wbkl.css';
import '../../css/r/rrgabdbqh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lnyhkdmbk"/><path class="k_cx7sb0x"/><path class="lz5bzhbjy"/><path class="izou83f4e"/><path class="ojhb_wbkl"/><path class="rrgabdbqh"/></g>`,
		"fallback": "kineticons:folder-key-filled",
	});
}

export default Component;
