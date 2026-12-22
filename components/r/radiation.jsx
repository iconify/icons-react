import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/ztu-supbw.css';
import '../../css/s/sa68_ub_g.css';
import '../../css/t/tat75pymz.css';
import '../../css/a/a2bssgbwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ztu-supbw"/><path class="sa68_ub_g"/><path class="tat75pymz"/><path class="a2bssgbwd"/></g>`,
		"fallback": "kubai-line:radiation",
	});
}

export default Component;
