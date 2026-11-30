import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m5w_wibex.css';
import '../../css/z/zje_pcbst.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/t/tp3ptcb1k.css';
import '../../css/q/qj1cszbri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m5w_wibex"/><path class="zje_pcbst"/><path class="boz1ay-3b"/><path class="tp3ptcb1k"/><path class="qj1cszbri"/></g>`,
		"fallback": "kineticons:file-code-corner-duotone",
	});
}

export default Component;
