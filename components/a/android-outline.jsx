import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s_-16b_ol.css';
import '../../css/n/n10qitpbs.css';
import '../../css/o/osgpa7iqg.css';
import '../../css/c/cdru3fb6o.css';
import '../../css/o/ow8_zubhu.css';
import '../../css/p/pnge2nw4v.css';
import '../../css/x/x4otv2bvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s_-16b_ol"/><path class="n10qitpbs"/><path class="osgpa7iqg"/><path class="cdru3fb6o"/><path class="ow8_zubhu"/><path class="pnge2nw4v"/><path class="x4otv2bvx"/></g>`,
		"fallback": "fmicon:android-outline",
	});
}

export default Component;
