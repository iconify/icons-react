import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vdhc49bkd.css';
import '../../css/m/m58oaacem.css';
import '../../css/k/kj87kx65t.css';
import '../../css/q/qwsf1pb5k.css';
import '../../css/p/pgwne0bii.css';
import '../../css/g/g5nq5fb_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="vdhc49bkd wm-k"/><path class="m58oaacem wm-a"/><path class="kj87kx65t wm-shadow"/><path class="qwsf1pb5k wm-k"/><path class="pgwne0bii wm-k"/><path class="g5nq5fb_k wm-a"/></g>`,
		"fallback": "withicons:snake-engrave",
	});
}

export default Component;
