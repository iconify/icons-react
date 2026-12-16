import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tlsu4zyio.css';
import '../../css/l/llhbhgbwo.css';
import '../../css/k/kgvl_ac0t.css';
import '../../css/s/spnf93r-f.css';
import '../../css/m/meq3lcc_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="tlsu4zyio wm-k"/><path class="llhbhgbwo wm-s"/><path class="kgvl_ac0t wm-shadow"/><path class="spnf93r-f wm-k"/><path class="meq3lcc_g wm-s"/></g>`,
		"fallback": "withicons:phone-plus-engrave",
	});
}

export default Component;
