import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ak2f73bzt.css';
import '../../css/y/y9_s2qp0x.css';
import '../../css/d/doth_lbmi.css';
import '../../css/n/nju_pcbnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ak2f73bzt"/><path class="y9_s2qp0x"/><path class="doth_lbmi"/><path class="nju_pcbnt"/></g>`,
		"fallback": "fmicon:video-slash-bold",
	});
}

export default Component;
