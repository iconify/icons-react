import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/skysjxbuf.css';
import '../../css/b/b9zf5hb9i.css';
import '../../css/n/nhvfj6hnf.css';
import '../../css/s/stvxzvfvb.css';
import '../../css/h/h6_bi0bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="skysjxbuf wm-k"/><path class="b9zf5hb9i wm-a"/><path class="nhvfj6hnf wm-shadow"/><path class="stvxzvfvb wm-k"/><path class="h6_bi0bnd wm-a"/></g>`,
		"fallback": "withicons:lamp-ceiling-engrave",
	});
}

export default Component;
