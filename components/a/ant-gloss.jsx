import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tofnps3ai.css';
import '../../css/f/fvugqgioi.css';
import '../../css/d/d6306ccpm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tofnps3ai wm-k"/><path class="fvugqgioi wm-k"/><path class="d6306ccpm wm-a"/></g>`,
		"fallback": "withicons:ant-gloss",
	});
}

export default Component;
