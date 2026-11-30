import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/l/lrxycybwx.css';
import '../../css/m/mqx2fxb5j.css';
import '../../css/h/h1xuq_ven.css';
import '../../css/d/d_488z_av.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="lrxycybwx"/><path class="mqx2fxb5j"/><path class="h1xuq_ven"/><path class="d_488z_av"/></g>`,
		"fallback": "kubai-line:chart-bar-horizontal",
	});
}

export default Component;
