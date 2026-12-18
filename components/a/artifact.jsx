import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lswkt8bim.css';
import '../../css/y/yqh1gkbst.css';
import '../../css/j/jnnvzoluj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lswkt8bim"/><path class="yqh1gkbst"/><line x1="12" x2="12" y1="9" y2="14.5"/><path class="jnnvzoluj"/></g>`,
		"fallback": "nodo:artifact",
	});
}

export default Component;
