import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mo9korbtk.css';
import '../../css/j/jilf5bcsu.css';
import '../../css/a/a-ql_acoa.css';
import '../../css/m/mh1in6beb.css';
import '../../css/b/b-y6g8l1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="mo9korbtk"/><path class="jilf5bcsu wm-k"/><path class="a-ql_acoa wm-s"/><path class="mh1in6beb wm-k"/><path class="b-y6g8l1u wm-s"/></g>`,
		"fallback": "withicons:user-round-check-sketch",
	});
}

export default Component;
