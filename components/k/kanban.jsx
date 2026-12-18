import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/ps8fr126s.css';
import '../../css/o/om7b1cbmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ps8fr126s"/><path class="om7b1cbmg"/></g>`,
		"fallback": "biskit:kanban",
	});
}

export default Component;
