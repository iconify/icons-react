import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bunljwboa.css';
import '../../css/b/brjrdoglr.css';
import '../../css/d/dutxyibgg.css';
import '../../css/t/t8xrmzovo.css';
import '../../css/b/bdbapsbfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="bunljwboa"/><path class="brjrdoglr"/><line x1="4.5" x2="13.5" y1="14.5" y2="14.5"/><circle class="dutxyibgg"/><circle class="t8xrmzovo"/><circle class="bdbapsbfl"/></g>`,
		"fallback": "nodo:spray-can",
	});
}

export default Component;
