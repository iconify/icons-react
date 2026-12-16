import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/amsjq0xuj.css';
import '../../css/o/oxg2ljbmx.css';
import '../../css/r/rcrwfxb1i.css';
import '../../css/n/nf_aijkui.css';
import '../../css/x/xg5dcqb1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="amsjq0xuj"/><path class="oxg2ljbmx wm-shine"/><path class="rcrwfxb1i wm-k"/><path class="nf_aijkui wm-a"/><path class="wm-deco xg5dcqb1n"/></g>`,
		"fallback": "withicons-kawaii:mic-vocal",
	});
}

export default Component;
