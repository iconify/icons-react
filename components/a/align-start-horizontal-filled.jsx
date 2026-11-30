import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g77y3wbps.css';
import '../../css/z/zc3p76bic.css';
import '../../css/h/he4extd7j.css';
import '../../css/x/xsyy2mbco.css';
import '../../css/t/tnmk610vr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g77y3wbps"/><path class="zc3p76bic"/><path class="he4extd7j"/><path class="xsyy2mbco"/><path class="tnmk610vr"/></g>`,
		"fallback": "kineticons:align-start-horizontal-filled",
	});
}

export default Component;
