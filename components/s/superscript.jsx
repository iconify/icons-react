import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pdptl0ina.css';
import '../../css/m/mkg-8cbjf.css';
import '../../css/t/tq-m_4r1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pdptl0ina"/><path class="mkg-8cbjf"/><path class="tq-m_4r1s"/></g>`,
		"fallback": "kineticons:superscript",
	});
}

export default Component;
