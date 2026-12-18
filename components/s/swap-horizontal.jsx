import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aspygrw8n.css';
import '../../css/w/wj_13fplx.css';
import '../../css/h/h12f4ccaw.css';
import '../../css/l/lguvu2t0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aspygrw8n"/><path class="wj_13fplx"/><path class="h12f4ccaw"/><path class="lguvu2t0t"/></g>`,
		"fallback": "biskit:swap-horizontal",
	});
}

export default Component;
