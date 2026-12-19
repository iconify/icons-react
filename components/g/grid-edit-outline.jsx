import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lviulcq7m.css';
import '../../css/n/nftg3gz-l.css';
import '../../css/o/oo9wu8fjp.css';
import '../../css/l/l0h3zhbha.css';
import '../../css/d/d1v8ofo0z.css';
import '../../css/i/i_ora9_or.css';
import '../../css/p/p1_birbua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lviulcq7m"/><path class="nftg3gz-l"/><path class="oo9wu8fjp"/><path class="l0h3zhbha"/><path class="d1v8ofo0z"/><path class="i_ora9_or"/><path class="p1_birbua"/></g>`,
		"fallback": "fmicon:grid-edit-outline",
	});
}

export default Component;
