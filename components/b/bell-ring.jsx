import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/l/lzstw_b-r.css';
import '../../css/n/n9__pbcit.css';
import '../../css/s/setwvywth.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="lzstw_b-r"/><path class="n9__pbcit"/><path class="setwvywth"/></g>`,
		"fallback": "biskit:bell-ring",
	});
}

export default Component;
