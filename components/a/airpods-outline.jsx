import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fi1hrabbr.css';
import '../../css/z/z2ua2beqo.css';
import '../../css/r/rkfot5b-b.css';
import '../../css/l/lmjphvbmw.css';
import '../../css/p/prqc9frko.css';
import '../../css/g/grhpc_gce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fi1hrabbr"/><path class="z2ua2beqo"/><path class="rkfot5b-b"/><path class="lmjphvbmw"/><path class="prqc9frko"/><path class="grhpc_gce"/></g>`,
		"fallback": "fmicon:airpods-outline",
	});
}

export default Component;
