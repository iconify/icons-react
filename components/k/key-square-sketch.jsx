import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mf29y2a-k.css';
import '../../css/c/c8f9g5btj.css';
import '../../css/g/gennuqb2o.css';
import '../../css/h/htxu21bvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="mf29y2a-k"/><path class="c8f9g5btj wm-a"/><path class="gennuqb2o wm-k"/><path class="htxu21bvv wm-a"/></g>`,
		"fallback": "withicons:key-square-sketch",
	});
}

export default Component;
