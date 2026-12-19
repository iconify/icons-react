import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/crk_gxa3y.css';
import '../../css/g/gbgrofbgx.css';
import '../../css/s/smy-2lbbs.css';
import '../../css/j/jiv9g1ifd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="crk_gxa3y"/><path class="gbgrofbgx"/><path class="smy-2lbbs"/><path class="jiv9g1ifd"/></g>`,
		"fallback": "fmicon:bluetooth-2-bulk",
	});
}

export default Component;
