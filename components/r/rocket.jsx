import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l6b8u_b-j.css';
import '../../css/r/r9h1l5bxm.css';
import '../../css/m/mdvcgkb-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l6b8u_b-j"/><path class="r9h1l5bxm"/><path class="mdvcgkb-b"/></g>`,
		"fallback": "kubai-line:rocket",
	});
}

export default Component;
