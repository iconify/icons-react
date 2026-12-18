import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vlydxd_ei.css';
import '../../css/l/lcgbj077i.css';
import '../../css/l/lzmhjxb-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vlydxd_ei"/><path class="lcgbj077i"/><line x1="10" x2="21" y1="15" y2="15"/><path class="lzmhjxb-d"/></g>`,
		"fallback": "nodo:file-export",
	});
}

export default Component;
