import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eim9_71-m.css';
import '../../css/z/zzhc11baa.css';
import '../../css/e/eddrzt85p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="eim9_71-m"/><path class="zzhc11baa"/><line x1="4.75" x2="4.75" y1="13.5" y2="21"/><path class="eddrzt85p"/></g>`,
		"fallback": "nodo:loudspeaker",
	});
}

export default Component;
