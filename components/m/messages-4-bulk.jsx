import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r1xginb6c.css';
import '../../css/u/ussc_er0l.css';
import '../../css/m/m_v2wfb0t.css';
import '../../css/j/jys9tkz_t.css';
import '../../css/p/pm9uagbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r1xginb6c"/><path class="ussc_er0l"/><path class="m_v2wfb0t"/><path class="jys9tkz_t"/><path class="pm9uagbia"/></g>`,
		"fallback": "fmicon:messages-4-bulk",
	});
}

export default Component;
