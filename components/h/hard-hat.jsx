import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nqky8_bxq.css';
import '../../css/y/y_jndp5nn.css';
import '../../css/x/x92wqcsqd.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nqky8_bxq"/><path class="y_jndp5nn"/><path class="x92wqcsqd"/></g>`,
		"fallback": "kubai-duotone:hard-hat",
	});
}

export default Component;
