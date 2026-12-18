import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xazm0bcfe.css';
import '../../css/y/yitct_buo.css';
import '../../css/a/at_r8hs9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xazm0bcfe"/><circle class="yitct_buo"/><path class="at_r8hs9a"/><line x1="16" x2="16" y1="8.5" y2="12"/></g>`,
		"fallback": "nodo:kill-switch",
	});
}

export default Component;
