import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sfc1z8tra.css';
import '../../css/p/pnsb4zi6b.css';
import '../../css/h/ha031ds1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sfc1z8tra"/><path class="pnsb4zi6b"/><path class="ha031ds1t"/></g>`,
		"fallback": "kubai-line:mail-x",
	});
}

export default Component;
