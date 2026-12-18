import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/x/xfatjbbob.css';
import '../../css/d/dygl0op_e.css';
import '../../css/u/ulg_8cdbp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="xfatjbbob"/><path class="dygl0op_e"/><path class="ulg_8cdbp"/></g>`,
		"fallback": "kubai-line:invoice",
	});
}

export default Component;
