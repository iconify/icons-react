import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lrf9-14do.css';
import '../../css/f/fpl-6y6ad.css';
import '../../css/a/a3wqs5bwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lrf9-14do"/><circle class="fpl-6y6ad"/><rect class="a3wqs5bwn"/></g>`,
		"fallback": "nodo:shapes",
	});
}

export default Component;
