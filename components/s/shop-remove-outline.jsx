import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ek2g_bcjt.css';
import '../../css/y/ynd_pozmz.css';
import '../../css/b/b8cwmzshw.css';
import '../../css/v/v7u2jnl8i.css';
import '../../css/a/aq8ehrbwd.css';
import '../../css/u/unkp9kmdn.css';
import '../../css/y/y6hnmrbpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ek2g_bcjt"/><path class="ynd_pozmz"/><path class="b8cwmzshw"/><path class="v7u2jnl8i"/><path class="aq8ehrbwd"/><path class="unkp9kmdn"/><path class="y6hnmrbpx"/></g>`,
		"fallback": "fmicon:shop-remove-outline",
	});
}

export default Component;
