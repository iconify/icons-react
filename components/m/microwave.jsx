import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kppahrb6z.css';
import '../../css/r/r8du128yl.css';
import '../../css/t/tuhs-wmlc.css';
import '../../css/r/rqilqkf1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kppahrb6z"/><path class="r8du128yl"/><path class="tuhs-wmlc"/><path class="rqilqkf1w"/></g>`,
		"fallback": "kubai-line:microwave",
	});
}

export default Component;
