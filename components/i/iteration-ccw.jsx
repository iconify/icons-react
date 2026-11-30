import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xc-s242hm.css';
import '../../css/i/iw03qi3sx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xc-s242hm"/><path class="iw03qi3sx"/></g>`,
		"fallback": "kubai-line:iteration-ccw",
	});
}

export default Component;
