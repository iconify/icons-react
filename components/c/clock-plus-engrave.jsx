import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vawm-j_vt.css';
import '../../css/o/oug-dgvof.css';
import '../../css/d/d4oa5vbln.css';
import '../../css/u/uti6bjbqa.css';
import '../../css/t/ttreygbsg.css';
import '../../css/v/vakh37eby.css';
import '../../css/c/c3wgojkty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="vawm-j_vt wm-k"/><path class="oug-dgvof wm-a"/><path class="d4oa5vbln wm-s"/><path class="uti6bjbqa wm-shadow"/><path class="ttreygbsg wm-k"/><path class="vakh37eby wm-a"/><path class="c3wgojkty wm-s"/></g>`,
		"fallback": "withicons:clock-plus-engrave",
	});
}

export default Component;
