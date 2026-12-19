import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kpp75bb-f.css';
import '../../css/b/bbyto-bgd.css';
import '../../css/t/tk6h4nisp.css';
import '../../css/h/h_bfzub-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kpp75bb-f"/><path class="bbyto-bgd"/><path class="tk6h4nisp"/><path class="h_bfzub-n"/></g>`,
		"fallback": "fmicon:hierarchy-bold",
	});
}

export default Component;
