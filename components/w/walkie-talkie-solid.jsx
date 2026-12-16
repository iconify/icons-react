import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/c/ck0ps_bxd.css';
import '../../css/w/we5wpn3sn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="ck0ps_bxd"/><path class="we5wpn3sn wm-a"/></g>`,
		"fallback": "withicons:walkie-talkie-solid",
	});
}

export default Component;
