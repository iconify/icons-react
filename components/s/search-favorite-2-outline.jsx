import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k3nid3p5x.css';
import '../../css/p/pu_mqvbnu.css';
import '../../css/a/ajz0m05lr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="k3nid3p5x"/><path class="pu_mqvbnu"/><path class="ajz0m05lr"/></g>`,
		"fallback": "fmicon:search-favorite-2-outline",
	});
}

export default Component;
