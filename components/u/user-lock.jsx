import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/al9dscbtm.css';
import '../../css/u/unxjolb4d.css';
import '../../css/k/kk51i4_oo.css';
import '../../css/q/qcv1kk_ce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="al9dscbtm"/><path class="unxjolb4d"/><path class="kk51i4_oo"/><path class="qcv1kk_ce"/></g>`,
		"fallback": "kineticons:user-lock",
	});
}

export default Component;
