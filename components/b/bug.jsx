import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/u29_nccgw.css';
import '../../css/l/l4z4n0m_n.css';
import '../../css/u/uj4jz6l0u.css';
import '../../css/s/sox4c2b3m.css';
import '../../css/z/z-67l8eco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="u29_nccgw wm-shadow"/><path class="l4z4n0m_n wm-shadow"/><path class="uj4jz6l0u"/><path class="sox4c2b3m"/><path class="z-67l8eco"/></g>`,
		"fallback": "withicons-brutal:bug",
	});
}

export default Component;
