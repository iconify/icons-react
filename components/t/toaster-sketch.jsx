import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/od4-jnb3a.css';
import '../../css/c/c5ajlybkp.css';
import '../../css/u/uf4_fzbxn.css';
import '../../css/c/ccytbdcfn.css';
import '../../css/r/r0zi01lzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="od4-jnb3a"/><path class="c5ajlybkp wm-a"/><path class="uf4_fzbxn wm-k"/><path class="ccytbdcfn wm-a"/><path class="r0zi01lzd wm-s"/></g>`,
		"fallback": "withicons:toaster-sketch",
	});
}

export default Component;
