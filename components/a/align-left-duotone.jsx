import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ctlqqabod.css';
import '../../css/h/hr2odxbdd.css';
import '../../css/r/rnoczvcre.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/u/ug3z9lush.css';
import '../../css/e/etjt6ibho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ctlqqabod"/><path class="hr2odxbdd"/><path class="rnoczvcre"/><path class="t_l-p1bke"/><path class="ug3z9lush"/><path class="etjt6ibho"/></g>`,
		"fallback": "kineticons:align-left-duotone",
	});
}

export default Component;
