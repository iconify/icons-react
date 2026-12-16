import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/t1-_3kb4k.css';
import '../../css/e/edjfgmb1w.css';
import '../../css/c/cimwpeghl.css';
import '../../css/u/uf6we-h-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="t1-_3kb4k wm-k"/><path class="edjfgmb1w wm-a"/><path class="cimwpeghl wm-k"/><path class="uf6we-h-y wm-a"/></g>`,
		"fallback": "withicons:elephant-sketch",
	});
}

export default Component;
