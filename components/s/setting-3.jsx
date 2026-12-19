import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/d/d5e-z4m3w.css';
import '../../css/e/eo_j8ddrt.css';
import '../../css/z/zlfrz0r3d.css';
import '../../css/k/kbsnmnz8r.css';
import '../../css/m/mkr90y73s.css';
import '../../css/b/bipawlbtc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="d5e-z4m3w"/><path class="eo_j8ddrt"/><path class="zlfrz0r3d"/><path class="kbsnmnz8r"/><path class="mkr90y73s"/><path class="bipawlbtc"/></g>`,
		"fallback": "fmicon:setting-3",
	});
}

export default Component;
