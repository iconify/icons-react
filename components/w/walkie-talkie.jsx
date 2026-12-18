import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xtsit4brn.css';
import '../../css/n/nk2j5jygn.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/u/uhmcihi5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xtsit4brn"/><path class="nk2j5jygn"/><path class="c48ahdn6d"/><path class="uhmcihi5l"/></g>`,
		"fallback": "kubai-line:walkie-talkie",
	});
}

export default Component;
