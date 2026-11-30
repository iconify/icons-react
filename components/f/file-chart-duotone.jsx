import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/s/shp_3w-hz.css';
import '../../css/v/vjfhkc1uk.css';
import '../../css/p/p9glzrbrb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="boz1ay-3b"/><path class="shp_3w-hz"/><path class="vjfhkc1uk"/><path class="p9glzrbrb"/></g>`,
		"fallback": "kineticons:file-chart-duotone",
	});
}

export default Component;
