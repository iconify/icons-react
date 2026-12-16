import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jj__u6b0y.css';
import '../../css/y/ybiv_zbbr.css';
import '../../css/s/s41078bvt.css';
import '../../css/h/hfq5-4bcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="jj__u6b0y"/><path class="wm-a ybiv_zbbr"/><path class="s41078bvt wm-k"/><path class="hfq5-4bcc wm-a"/></g>`,
		"fallback": "withicons:file-terminal-sketch",
	});
}

export default Component;
