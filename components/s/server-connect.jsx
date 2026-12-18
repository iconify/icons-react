import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/n/nv-hj6blo.css';
import '../../css/j/jb-3_6bcc.css';
import '../../css/m/m36t4-eyl.css';
import '../../css/r/rqla371fj.css';
import '../../css/c/cc0nm9avr.css';
import '../../css/k/kl-95hmcm.css';
import '../../css/w/w3by2ib8w.css';
import '../../css/a/ahljewbxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="nv-hj6blo"/><path class="jb-3_6bcc"/><path class="m36t4-eyl"/><path class="rqla371fj"/><path class="cc0nm9avr"/><path class="kl-95hmcm"/><path class="w3by2ib8w"/><path class="ahljewbxa"/></g>`,
		"fallback": "biskit:server-connect",
	});
}

export default Component;
