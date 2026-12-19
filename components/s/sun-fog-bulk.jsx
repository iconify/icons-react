import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a2pyo5b1r.css';
import '../../css/c/cy8pifbue.css';
import '../../css/p/p2rd_pizv.css';
import '../../css/b/blhf81b_l.css';
import '../../css/o/oi26tu6ms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a2pyo5b1r"/><path class="cy8pifbue"/><path class="p2rd_pizv"/><path class="blhf81b_l"/><path class="oi26tu6ms"/></g>`,
		"fallback": "fmicon:sun-fog-bulk",
	});
}

export default Component;
