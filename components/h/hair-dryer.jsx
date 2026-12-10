import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w2ik11b4d.css';
import '../../css/c/cwxp_c99r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w2ik11b4d"/><path class="cwxp_c99r"/></g>`,
		"fallback": "kubai-line:hair-dryer",
	});
}

export default Component;
