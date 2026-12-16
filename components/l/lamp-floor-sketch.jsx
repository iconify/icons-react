import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qc3-xj6-i.css';
import '../../css/m/mxdv7qadd.css';
import '../../css/h/hpbxmhb5n.css';
import '../../css/c/c9c98qbqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="qc3-xj6-i wm-deco"/><path class="mxdv7qadd wm-k"/><path class="hpbxmhb5n wm-k"/><path class="c9c98qbqi wm-a"/></g>`,
		"fallback": "withicons:lamp-floor-sketch",
	});
}

export default Component;
