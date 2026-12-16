import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tksvyubxo.css';
import '../../css/u/ujjvotbak.css';
import '../../css/b/bwt9ecb2c.css';
import '../../css/m/m31b4hb_n.css';
import '../../css/b/br19b_b6m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="tksvyubxo"/><path class="ujjvotbak wm-shadow"/><path class="bwt9ecb2c"/><path class="m31b4hb_n"/><path class="br19b_b6m wm-k"/></g>`,
		"fallback": "withicons:squirrel-engrave",
	});
}

export default Component;
