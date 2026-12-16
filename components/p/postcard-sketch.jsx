import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/s69qlbe6h.css';
import '../../css/m/mdlc_tf_w.css';
import '../../css/v/v5wy4cz_j.css';
import '../../css/r/rg8tlxbym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="s69qlbe6h"/><path class="mdlc_tf_w wm-a"/><path class="v5wy4cz_j wm-k"/><path class="rg8tlxbym wm-a"/></g>`,
		"fallback": "withicons:postcard-sketch",
	});
}

export default Component;
