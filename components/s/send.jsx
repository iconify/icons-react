import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/t2aje9b5h.css';
import '../../css/t/toe29gbun.css';
import '../../css/w/w_njr_bfp.css';
import '../../css/a/aiw7wdcmy.css';
import '../../css/i/ih64bwl1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="t2aje9b5h wm-shadow"/><path class="toe29gbun wm-shadow"/><path class="w_njr_bfp"/><path class="aiw7wdcmy"/><path class="ih64bwl1e"/></g>`,
		"fallback": "withicons-brutal:send",
	});
}

export default Component;
