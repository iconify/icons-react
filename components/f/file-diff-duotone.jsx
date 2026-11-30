import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/j/jtt8g10_o.css';
import '../../css/c/cnjh1eb5e.css';
import '../../css/k/kdybz_aht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="jtt8g10_o"/><path class="cnjh1eb5e"/><path class="kdybz_aht"/></g>`,
		"fallback": "kineticons:file-diff-duotone",
	});
}

export default Component;
