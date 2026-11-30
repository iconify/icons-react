import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j2vd0ec0t.css';
import '../../css/m/msfza1b1n.css';
import '../../css/m/m_wc5gb6c.css';
import '../../css/n/nxab-kxlu.css';
import '../../css/s/sh_0abcpm.css';
import '../../css/i/im__e2oek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j2vd0ec0t"/><path class="msfza1b1n"/><path class="m_wc5gb6c"/><path class="nxab-kxlu"/><path class="sh_0abcpm"/><path class="im__e2oek"/></g>`,
		"fallback": "kineticons:arrow-right-from-line-duotone",
	});
}

export default Component;
