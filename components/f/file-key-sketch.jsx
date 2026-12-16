import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/dotlpr6_r.css';
import '../../css/u/upl4gxbrr.css';
import '../../css/k/kabd1zxah.css';
import '../../css/g/gi_ujfbym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="dotlpr6_r"/><path class="upl4gxbrr wm-a"/><path class="kabd1zxah wm-k"/><path class="gi_ujfbym wm-a"/></g>`,
		"fallback": "withicons:file-key-sketch",
	});
}

export default Component;
