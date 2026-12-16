import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x1ha-ps6x.css';
import '../../css/h/hvjlmpbhk.css';
import '../../css/g/g2g04fgfg.css';
import '../../css/z/zwi-ro5dr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wm-k x1ha-ps6x"/><path class="hvjlmpbhk wm-k"/><path class="g2g04fgfg wm-a"/><path class="zwi-ro5dr"/></g>`,
		"fallback": "withicons:puja-thali",
	});
}

export default Component;
