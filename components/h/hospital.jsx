import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yw2wdncae.css';
import '../../css/e/exvhpqbza.css';
import '../../css/x/xgchl40vm.css';
import '../../css/u/uwlk-_bxl.css';
import '../../css/p/pgapx0bfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="yw2wdncae"/><path class="exvhpqbza"/><path class="xgchl40vm"/><path class="uwlk-_bxl"/><path class="pgapx0bfh"/></g>`,
		"fallback": "fmicon:hospital",
	});
}

export default Component;
