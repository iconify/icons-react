import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/icmk_bc5x.css';
import '../../css/r/rql8wyb0r.css';
import '../../css/d/d88p1kgfk.css';
import '../../css/p/plnj_8bqj.css';
import '../../css/t/tt3qh4bvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="icmk_bc5x"/><path class="rql8wyb0r wm-k"/><path class="d88p1kgfk wm-a"/><path class="plnj_8bqj wm-k"/><path class="tt3qh4bvf wm-a"/></g>`,
		"fallback": "withicons:trumpet-sketch",
	});
}

export default Component;
