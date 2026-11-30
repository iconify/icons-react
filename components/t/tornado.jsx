import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uqzgrzbdo.css';
import '../../css/q/qipyacbxt.css';
import '../../css/o/oj4ohcjul.css';
import '../../css/p/p1tqh99-i.css';
import '../../css/f/fd2_btb2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uqzgrzbdo"/><path class="qipyacbxt"/><path class="oj4ohcjul"/><path class="p1tqh99-i"/><path class="fd2_btb2o"/></g>`,
		"fallback": "kubai-line:tornado",
	});
}

export default Component;
