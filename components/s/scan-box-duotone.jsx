import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/e/etsi054qe.css';
import '../../css/q/q_4zbdg2i.css';
import '../../css/e/e57mllb1i.css';
import '../../css/f/fcazsdb1u.css';
import '../../css/b/bxva34boi.css';
import '../../css/b/bm2xoybqz.css';
import '../../css/p/pp2rfmb2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="etsi054qe"/><path class="q_4zbdg2i"/><path class="e57mllb1i"/><path class="fcazsdb1u"/><path class="bxva34boi"/><path class="bm2xoybqz"/><path class="pp2rfmb2h"/></g>`,
		"fallback": "kineticons:scan-box-duotone",
	});
}

export default Component;
