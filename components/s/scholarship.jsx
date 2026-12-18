import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uf8dgtocg.css';
import '../../css/i/it2vy1b2p.css';
import '../../css/m/mv_7md36t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uf8dgtocg"/><path class="it2vy1b2p"/><path class="mv_7md36t"/><line x1="12" x2="12" y1="18.5" y2="19.5"/><line x1="20" x2="20" y1="6.5" y2="10"/></g>`,
		"fallback": "nodo:scholarship",
	});
}

export default Component;
