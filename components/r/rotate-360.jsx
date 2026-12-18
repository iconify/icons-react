import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v675lrc2b.css';
import '../../css/w/wlglq9b0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v675lrc2b"/><path class="wlglq9b0j"/></g>`,
		"fallback": "nodo:rotate-360",
	});
}

export default Component;
