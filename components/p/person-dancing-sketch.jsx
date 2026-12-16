import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/iy2oxqbpg.css';
import '../../css/d/dexb08hpg.css';
import '../../css/c/cn6dgtdbs.css';
import '../../css/p/pjlqsvbpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="iy2oxqbpg wm-k"/><path class="dexb08hpg wm-a"/><path class="cn6dgtdbs wm-k"/><path class="pjlqsvbpt wm-a"/></g>`,
		"fallback": "withicons:person-dancing-sketch",
	});
}

export default Component;
