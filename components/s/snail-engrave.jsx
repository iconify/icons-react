import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vk3qa9i6h.css';
import '../../css/f/fjf_y8b5s.css';
import '../../css/o/omlx0gblk.css';
import '../../css/r/rv4mr9bjn.css';
import '../../css/a/avu1xsbjv.css';
import '../../css/d/d_jst5muv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="vk3qa9i6h wm-k"/><path class="fjf_y8b5s wm-a"/><path class="omlx0gblk wm-shadow"/><path class="rv4mr9bjn wm-k"/><path class="avu1xsbjv wm-k"/><path class="d_jst5muv wm-a"/></g>`,
		"fallback": "withicons:snail-engrave",
	});
}

export default Component;
