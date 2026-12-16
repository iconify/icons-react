import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/l0awk21op.css';
import '../../css/p/pq--5ca5r.css';
import '../../css/n/nge5cfbll.css';
import '../../css/c/ct534-z2e.css';
import '../../css/s/sfrd_o-7z.css';
import '../../css/i/ifjhuiblz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="l0awk21op wm-deco"/><path class="pq--5ca5r wm-deco"/><path class="nge5cfbll wm-deco"/><path class="ct534-z2e wm-k"/><path class="sfrd_o-7z wm-a"/><path class="ifjhuiblz wm-k"/></g>`,
		"fallback": "withicons:sliders-horizontal-blueprint",
	});
}

export default Component;
