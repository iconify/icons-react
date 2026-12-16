import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tw3sfyn8b.css';
import '../../css/m/m2s_ux-ta.css';
import '../../css/f/f1qq8ugrf.css';
import '../../css/s/sukohubkj.css';
import '../../css/d/d9068bb3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="tw3sfyn8b wm-k"/><path class="m2s_ux-ta wm-a"/><path class="f1qq8ugrf wm-shadow"/><path class="sukohubkj wm-a"/><path class="d9068bb3u wm-k"/></g>`,
		"fallback": "withicons:chart-waterfall-engrave",
	});
}

export default Component;
