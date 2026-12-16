import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/ea1h9aceb.css';
import '../../css/b/bibmo2aph.css';
import '../../css/s/sepl_4bct.css';
import '../../css/a/aebdvsb1k.css';
import '../../css/t/tm_swsbqu.css';
import '../../css/r/rgve52bxs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ea1h9aceb wm-k"/><path class="bibmo2aph wm-a"/><path class="sepl_4bct wm-shadow"/><path class="aebdvsb1k wm-k"/><path class="tm_swsbqu wm-k"/><path class="rgve52bxs wm-a"/></g>`,
		"fallback": "withicons:tractor-engrave",
	});
}

export default Component;
