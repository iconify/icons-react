import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m_uekfbrs.css';
import '../../css/a/a48nj_bvs.css';
import '../../css/e/en_ed3b6e.css';
import '../../css/b/bzlp3_nhf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m_uekfbrs"/><path class="a48nj_bvs"/><path class="en_ed3b6e"/><path class="bzlp3_nhf"/></g>`,
		"fallback": "fmicon:windows-outline",
	});
}

export default Component;
