import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/z/zey8rubqr.css';
import '../../css/c/caf9-acnc.css';
import '../../css/j/jol85ibef.css';
import '../../css/j/jl8z2qbht.css';
import '../../css/t/t-sa5acms.css';
import '../../css/f/fig6ujb-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="zey8rubqr"/><path class="caf9-acnc wm-shine"/><path class="jol85ibef wm-k"/><path class="jl8z2qbht wm-a"/><path class="t-sa5acms"/><path class="fig6ujb-p"/></g>`,
		"fallback": "withicons-kawaii:fast-forward",
	});
}

export default Component;
