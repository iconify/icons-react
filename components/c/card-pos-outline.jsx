import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rpvmnccso.css';
import '../../css/s/s8-356bik.css';
import '../../css/c/coljeibgo.css';
import '../../css/r/rkzb1mbum.css';
import '../../css/c/cvxyg5bxb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rpvmnccso"/><path class="s8-356bik"/><path class="coljeibgo"/><path class="rkzb1mbum"/><path class="cvxyg5bxb"/></g>`,
		"fallback": "fmicon:card-pos-outline",
	});
}

export default Component;
