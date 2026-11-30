import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/g/g9rocc3si.css';
import '../../css/j/j_r0_dcaw.css';
import '../../css/v/vowrrcxvu.css';
import '../../css/o/o4wt8cgvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="boz1ay-3b"/><path class="g9rocc3si"/><path class="j_r0_dcaw"/><path class="vowrrcxvu"/><path class="o4wt8cgvb"/></g>`,
		"fallback": "kineticons:file-spreadsheet-duotone",
	});
}

export default Component;
