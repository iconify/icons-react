import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/xy2hf6byp.css';
import '../../css/y/yrppj-qxd.css';
import '../../css/q/q6s33vbvv.css';
import '../../css/k/kvretqlns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k xy2hf6byp"/><path class="wm-a yrppj-qxd"/><path class="q6s33vbvv wm-k"/><path class="kvretqlns wm-a"/></g>`,
		"fallback": "withicons:chili-sketch",
	});
}

export default Component;
