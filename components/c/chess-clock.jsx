import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dlsndcz2m.css';
import '../../css/a/arplw2bob.css';
import '../../css/c/cx9icivpi.css';
import '../../css/l/liwjcsbgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dlsndcz2m"/><circle class="arplw2bob"/><circle class="cx9icivpi"/><path class="liwjcsbgv"/></g>`,
		"fallback": "nodo:chess-clock",
	});
}

export default Component;
