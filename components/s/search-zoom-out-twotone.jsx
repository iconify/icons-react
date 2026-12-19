import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jtv-cmxuc.css';
import '../../css/k/k14ultboe.css';
import '../../css/u/u88txmbwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jtv-cmxuc"/><path class="k14ultboe"/><path class="u88txmbwk"/></g>`,
		"fallback": "fmicon:search-zoom-out-twotone",
	});
}

export default Component;
