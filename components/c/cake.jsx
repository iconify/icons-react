import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yj_mjubmk.css';
import '../../css/w/wr1ait34z.css';
import '../../css/p/p41g-mb0v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yj_mjubmk"/><path class="wr1ait34z"/><line x1="12" x2="12" y1="8" y2="11"/><path class="p41g-mb0v"/></g>`,
		"fallback": "nodo:cake",
	});
}

export default Component;
