import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/t4f2o_mvc.css';
import '../../css/n/n9warlb9r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="t4f2o_mvc"/><path class="n9warlb9r"/></g>`,
		"fallback": "withicons:abacus-sketch",
	});
}

export default Component;
