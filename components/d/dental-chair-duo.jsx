import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l10qo0b4a.css';
import '../../css/m/m_d1bjabk.css';
import '../../css/y/ytxtiybit.css';
import '../../css/m/mtreugqse.css';
import '../../css/o/o827bbcav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l10qo0b4a"/><path class="m_d1bjabk wm-a"/><path class="ytxtiybit"/><path class="mtreugqse wm-a"/><path class="o827bbcav wm-a"/></g>`,
		"fallback": "withicons:dental-chair-duo",
	});
}

export default Component;
