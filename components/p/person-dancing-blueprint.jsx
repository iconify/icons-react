import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/k/k1s83clyc.css';
import '../../css/f/f22o3bcfn.css';
import '../../css/j/j8_g5b2wh.css';
import '../../css/d/d8tpkcbic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="k1s83clyc wm-deco"/><path class="f22o3bcfn wm-deco"/><circle class="j8_g5b2wh wm-k"/><path class="d8tpkcbic wm-k"/></g>`,
		"fallback": "withicons:person-dancing-blueprint",
	});
}

export default Component;
