import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/l/lryy93byj.css';
import '../../css/p/p8_a1977c.css';
import '../../css/j/j9oibyb_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="lryy93byj"/><path class="p8_a1977c"/><path class="j9oibyb_g"/></g>`,
		"fallback": "biskit:mail-new",
	});
}

export default Component;
