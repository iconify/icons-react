import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/whd7-hl6y.css';
import '../../css/w/w3mmppd7m.css';
import '../../css/q/q5ty2f3-s.css';
import '../../css/t/tulmf5bed.css';
import '../../css/e/e_o28f1-b.css';
import '../../css/s/st1arvbax.css';
import '../../css/z/zo_iuc9mi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="whd7-hl6y"/><path class="w3mmppd7m"/><path class="q5ty2f3-s"/><path class="tulmf5bed"/><path class="e_o28f1-b"/><circle class="st1arvbax"/><path class="zo_iuc9mi"/></g>`,
		"fallback": "biskit:music-notes",
	});
}

export default Component;
