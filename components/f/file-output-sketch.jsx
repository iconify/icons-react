import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c9lnbhvlf.css';
import '../../css/g/gbj1nxbiu.css';
import '../../css/a/aie7dlbtp.css';
import '../../css/c/cfa4lublj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="c9lnbhvlf"/><path class="gbj1nxbiu wm-k"/><path class="aie7dlbtp wm-k"/><path class="cfa4lublj wm-a"/></g>`,
		"fallback": "withicons:file-output-sketch",
	});
}

export default Component;
