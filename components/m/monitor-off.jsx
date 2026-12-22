import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/soct-uh2z.css';
import '../../css/c/cra7ocb6m.css';
import '../../css/c/ccx0wcbpv.css';
import '../../css/z/zdl-7lb6f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="soct-uh2z"/><path class="cra7ocb6m"/><path class="ccx0wcbpv"/><path class="zdl-7lb6f"/></g>`,
		"fallback": "matita:monitor-off",
	});
}

export default Component;
