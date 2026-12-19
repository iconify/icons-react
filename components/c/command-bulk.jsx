import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s1ybkfb5p.css';
import '../../css/w/wovgmsbig.css';
import '../../css/m/m_uwr6bsp.css';
import '../../css/m/m0z12w7nc.css';
import '../../css/e/ez4c289mz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s1ybkfb5p"/><path class="wovgmsbig"/><path class="m_uwr6bsp"/><path class="m0z12w7nc"/><path class="ez4c289mz"/></g>`,
		"fallback": "fmicon:command-bulk",
	});
}

export default Component;
