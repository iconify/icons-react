import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k_j0rv86e.css';
import '../../css/w/ww2_hpy0d.css';
import '../../css/s/sz0kxzb4t.css';
import '../../css/w/wibkd91cj.css';
import '../../css/x/xee-89gou.css';
import '../../css/p/pqgz2ubon.css';
import '../../css/w/w4lm3kgxu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k_j0rv86e"/><path class="ww2_hpy0d"/><path class="sz0kxzb4t"/><path class="wibkd91cj"/><path class="xee-89gou"/><path class="pqgz2ubon"/><path class="w4lm3kgxu"/></g>`,
		"fallback": "fmicon:wallet-add-2",
	});
}

export default Component;
