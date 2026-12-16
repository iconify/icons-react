import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/asliqabah.css';
import '../../css/m/m9wvwqbcr.css';
import '../../css/p/pdsuge-bm.css';
import '../../css/m/m4s_lmbjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="asliqabah"/><path class="m9wvwqbcr wm-a"/><path class="pdsuge-bm wm-k"/><path class="m4s_lmbjt wm-a"/></g>`,
		"fallback": "withicons:file-symlink-sketch",
	});
}

export default Component;
