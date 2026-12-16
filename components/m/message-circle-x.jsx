import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/v5fz6ctfc.css';
import '../../css/c/ckl0wibkj.css';
import '../../css/h/h1u38ubid.css';
import '../../css/p/pvlvkjb2v.css';
import '../../css/n/n6ogc4itn.css';
import '../../css/s/s2wb2sb7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="v5fz6ctfc wm-shadow"/><path class="ckl0wibkj"/><path class="h1u38ubid"/><path class="pvlvkjb2v"/><path class="n6ogc4itn"/><path class="s2wb2sb7h"/></g>`,
		"fallback": "withicons-retro:message-circle-x",
	});
}

export default Component;
