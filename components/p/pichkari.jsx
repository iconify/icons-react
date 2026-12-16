import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i8n5v7b-u.css';
import '../../css/b/bn5n41btk.css';
import '../../css/p/pikd7sbqd.css';
import '../../css/y/yhi5_sbbd.css';
import '../../css/t/te4iqfy9t.css';
import '../../css/m/m_kf_cbdb.css';
import '../../css/q/qafvj7bcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="i8n5v7b-u"/><path class="bn5n41btk"/><path class="pikd7sbqd wm-a"/><circle class="wm-a yhi5_sbbd"/><path class="te4iqfy9t wm-s"/><circle class="m_kf_cbdb wm-s"/><circle class="qafvj7bcc wm-s"/></g>`,
		"fallback": "withicons:pichkari",
	});
}

export default Component;
