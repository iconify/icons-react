import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hxm9qcc_e.css';
import '../../css/u/ue7yk4bnv.css';
import '../../css/b/bxmt7nbci.css';
import '../../css/n/n8ezsrb8d.css';
import '../../css/w/wtj2r973z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="hxm9qcc_e"/><path class="ue7yk4bnv wm-shine"/><path class="bxmt7nbci wm-k"/><path class="n8ezsrb8d wm-a"/><path class="wm-deco wtj2r973z"/></g>`,
		"fallback": "withicons-kawaii:factory",
	});
}

export default Component;
