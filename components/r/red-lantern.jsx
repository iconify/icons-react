import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wa3538bft.css';
import '../../css/r/r4jx255cg.css';
import '../../css/q/qe_ez0yil.css';
import '../../css/f/f1s_81bga.css';
import '../../css/w/wb3c7x6fa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wa3538bft"/><path class="r4jx255cg wm-shine"/><path class="qe_ez0yil wm-k"/><path class="f1s_81bga wm-a"/><path class="wb3c7x6fa wm-deco"/></g>`,
		"fallback": "withicons-kawaii:red-lantern",
	});
}

export default Component;
