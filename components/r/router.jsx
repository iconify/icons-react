import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h0quect4j.css';
import '../../css/f/fwwte1b3c.css';
import '../../css/d/dpyhh72cd.css';
import '../../css/h/hsu5chldw.css';
import '../../css/j/j_ioy_bgx.css';
import '../../css/g/g1gkembdr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h0quect4j"/><path class="fwwte1b3c"/><path class="dpyhh72cd"/><path class="hsu5chldw"/><path class="j_ioy_bgx"/><path class="g1gkembdr"/></g>`,
		"fallback": "kubai-line:router",
	});
}

export default Component;
