import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/ydjs4g28v.css';
import '../../css/v/vpkp_cd6f.css';
import '../../css/q/qzqzc57ct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-k ydjs4g28v"/><path class="vpkp_cd6f"/><path class="qzqzc57ct wm-s"/></g>`,
		"fallback": "withicons-bauhaus:tickets-plane",
	});
}

export default Component;
