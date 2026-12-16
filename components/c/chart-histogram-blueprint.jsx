import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/r/r9vi8_bke.css';
import '../../css/u/u7d2hzbvv.css';
import '../../css/b/bxjv56brc.css';
import '../../css/d/d1hoj745e.css';
import '../../css/r/rd_caz2zm.css';
import '../../css/s/sbv0ybukk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="r9vi8_bke wm-deco"/><path class="u7d2hzbvv wm-deco"/><path class="bxjv56brc wm-deco"/><path class="d1hoj745e wm-k"/><path class="rd_caz2zm wm-a"/><path class="sbv0ybukk wm-k"/></g>`,
		"fallback": "withicons:chart-histogram-blueprint",
	});
}

export default Component;
