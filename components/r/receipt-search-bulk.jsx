import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p5niwvo-j.css';
import '../../css/p/plweirbkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p5niwvo-j"/><path class="plweirbkg"/></g>`,
		"fallback": "fmicon:receipt-search-bulk",
	});
}

export default Component;
