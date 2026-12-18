import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nip98s-pn.css';
import '../../css/z/z76mbvbau.css';
import '../../css/q/q5_3nmzph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nip98s-pn"/><line x1="6" x2="12" y1="9.5" y2="9.5"/><rect class="z76mbvbau"/><path class="q5_3nmzph"/></g>`,
		"fallback": "nodo:cheque-check",
	});
}

export default Component;
