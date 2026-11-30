import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mymk-49cb.css';
import '../../css/d/dt0rf1y6t.css';
import '../../css/c/c0dp1z1iz.css';
import '../../css/z/z64qifbfc.css';
import '../../css/f/fz-v0sr0z.css';
import '../../css/t/tnaedk64w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mymk-49cb"/><path class="dt0rf1y6t"/><path class="c0dp1z1iz"/><path class="z64qifbfc"/><path class="fz-v0sr0z"/><path class="tnaedk64w"/></g>`,
		"fallback": "kubai-line:git-pull-request-closed",
	});
}

export default Component;
