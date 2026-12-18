import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b8on8pacb.css';
import '../../css/h/hs5a_7b1n.css';
import '../../css/k/k2-apbbkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b8on8pacb"/><path class="hs5a_7b1n"/><path class="k2-apbbkm"/></g>`,
		"fallback": "kubai-line:hard-hat",
	});
}

export default Component;
