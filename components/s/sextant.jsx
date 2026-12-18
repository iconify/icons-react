import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tht8ykbnl.css';
import '../../css/p/pjjtesbcd.css';
import '../../css/b/by5inobwr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tht8ykbnl"/><path class="pjjtesbcd"/><line x1="12" x2="14.75" y1="3.5" y2="19.75"/><rect class="by5inobwr"/></g>`,
		"fallback": "nodo:sextant",
	});
}

export default Component;
