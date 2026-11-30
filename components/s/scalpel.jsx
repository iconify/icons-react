import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d1j2v_2su.css';
import '../../css/l/lnvtuxbtw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d1j2v_2su"/><path class="lnvtuxbtw"/></g>`,
		"fallback": "kubai-line:scalpel",
	});
}

export default Component;
