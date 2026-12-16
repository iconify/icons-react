import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/z5f4exbmu.css';
import '../../css/l/l78dqrb4j.css';
import '../../css/k/kb8tr-9ej.css';
import '../../css/f/fl7cjibqx.css';
import '../../css/i/isc7krb0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="z5f4exbmu"/><path class="l78dqrb4j wm-k"/><path class="kb8tr-9ej wm-a"/><path class="fl7cjibqx wm-k"/><path class="isc7krb0j wm-a"/></g>`,
		"fallback": "withicons:bed-single-sketch",
	});
}

export default Component;
