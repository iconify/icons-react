import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ozi966b8x.css';
import '../../css/w/weddopsmh.css';
import '../../css/x/xtfbkkbsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ozi966b8x"/><path class="weddopsmh"/><path class="xtfbkkbsq"/></g>`,
		"fallback": "kubai-line:desktop",
	});
}

export default Component;
