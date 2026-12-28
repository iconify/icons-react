import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/t/t_6l1d5fy.css';
import '../../css/w/wg7jo2ikn.css';
import '../../css/l/lol2ewbdv.css';
import '../../css/n/n20d3jbif.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="t_6l1d5fy"/><path class="wg7jo2ikn"/><path class="lol2ewbdv"/><path class="n20d3jbif"/>`,
		"fallback": "flag:ag-4x3",
	});
}

export default Component;
