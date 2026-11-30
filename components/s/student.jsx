import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kd_4i6xof.css';
import '../../css/t/tswsslb1f.css';
import '../../css/z/z3uv1028r.css';
import '../../css/n/ntgur7q7y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kd_4i6xof"/><path class="tswsslb1f"/><path class="z3uv1028r"/><path class="ntgur7q7y"/></g>`,
		"fallback": "iconaut:student",
	});
}

export default Component;
