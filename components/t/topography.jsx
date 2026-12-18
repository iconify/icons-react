import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g6-omfbav.css';
import '../../css/d/dbtg6703o.css';
import '../../css/b/bsqqkccxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g6-omfbav"/><path class="dbtg6703o"/><path class="bsqqkccxa"/></g>`,
		"fallback": "nodo:topography",
	});
}

export default Component;
