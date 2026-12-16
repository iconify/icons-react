import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/ti52f007s.css';
import '../../css/m/m_mq_97mt.css';
import '../../css/h/hsfex19yj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="ti52f007s wm-deco"/><path class="m_mq_97mt wm-k"/><path class="hsfex19yj wm-a"/></g>`,
		"fallback": "withicons:kayak-blueprint",
	});
}

export default Component;
