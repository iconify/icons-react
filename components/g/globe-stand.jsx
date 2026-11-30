import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z3vd74bjn.css';
import '../../css/x/xkm7_mb0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z3vd74bjn"/><path class="xkm7_mb0g"/></g>`,
		"fallback": "kubai-line:globe-stand",
	});
}

export default Component;
