import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hs5-tp03k.css';
import '../../css/v/vmg8vd3xy.css';
import '../../css/x/xp--dkg_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hs5-tp03k"/><path class="vmg8vd3xy"/><path class="xp--dkg_w"/></g>`,
		"fallback": "kubai-line:mouse-wired",
	});
}

export default Component;
