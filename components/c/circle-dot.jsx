import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l5eak3k2p.css';
import '../../css/l/l37ypubmk.css';
import '../../css/t/texfe7b7y.css';
import '../../css/i/iyflfubem.css';
import '../../css/c/c82ml2b_x.css';
import '../../css/p/pxqahlbbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="l5eak3k2p"><circle class="l37ypubmk wm-shadow"/><circle class="texfe7b7y wm-shadow"/><circle class="iyflfubem wm-shadow"/><circle class="c82ml2b_x wm-k"/><circle class="pxqahlbbz wm-a"/></g>`,
		"fallback": "withicons-brutal:circle-dot",
	});
}

export default Component;
