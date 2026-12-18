import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/e/eaoxngb7f.css';
import '../../css/j/j9oibyb_g.css';
import '../../css/l/lryy93byj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="eaoxngb7f"/><path class="j9oibyb_g"/><path class="lryy93byj"/></g>`,
		"fallback": "biskit:mail-new-2",
	});
}

export default Component;
