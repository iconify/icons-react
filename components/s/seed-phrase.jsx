import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtql1dblt.css';
import '../../css/q/quot51b-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rtql1dblt"/><line x1="6" x2="10" y1="14.5" y2="14.5"/><line x1="14" x2="18" y1="14.5" y2="14.5"/><line x1="6" x2="10" y1="18" y2="18"/><line x1="14" x2="18" y1="18" y2="18"/><line x1="12" x2="12" y1="11" y2="7.5"/><path class="quot51b-p"/></g>`,
		"fallback": "nodo:seed-phrase",
	});
}

export default Component;
