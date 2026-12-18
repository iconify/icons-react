import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/ghpnb5bbk.css';
import '../../css/w/wzttx6b3i.css';
import '../../css/q/ql3ovbcxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ghpnb5bbk"/><circle class="wzttx6b3i"/><line x1="17.07" x2="6.93" y1="13.74" y2="6.51"/><circle class="ql3ovbcxp"/><line x1="6.5" x2="6.5" y1="16.5" y2="18"/><line x1="9.5" x2="9.5" y1="16.5" y2="18"/><line x1="12.5" x2="12.5" y1="16.5" y2="18"/></g>`,
		"fallback": "nodo:paper-cutter",
	});
}

export default Component;
