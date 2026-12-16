import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/ocltlwt7l.css';
import '../../css/n/n3m_rlble.css';
import '../../css/e/eevxbvbab.css';
import '../../css/l/lag8_ac-f.css';
import '../../css/x/xi_d_7bld.css';
import '../../css/k/kris0pbfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ocltlwt7l wm-shadow"/><path class="n3m_rlble"/><path class="eevxbvbab"/><path class="lag8_ac-f"/><path class="xi_d_7bld"/><path class="kris0pbfh wm-s"/></g>`,
		"fallback": "withicons-retro:trash-x",
	});
}

export default Component;
