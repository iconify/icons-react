import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/t1r_g8bwx.css';
import '../../css/h/hgeamvb1t.css';
import '../../css/m/m-76t6mkk.css';
import '../../css/m/mo5on5bhm.css';
import '../../css/v/v96mv4btx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="t1r_g8bwx"/><path class="hgeamvb1t wm-shine"/><path class="m-76t6mkk wm-k"/><path class="mo5on5bhm wm-a"/><path class="v96mv4btx wm-deco"/></g>`,
		"fallback": "withicons-kawaii:cupid-bow",
	});
}

export default Component;
