import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hiy5hfs4d.css';
import '../../css/c/co8lk6u_k.css';
import '../../css/p/p6zr313sn.css';
import '../../css/l/l786bubhu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="hiy5hfs4d"/><path class="co8lk6u_k wm-a"/><path class="p6zr313sn wm-k"/><path class="l786bubhu wm-a"/></g>`,
		"fallback": "withicons:mic-2-sketch",
	});
}

export default Component;
