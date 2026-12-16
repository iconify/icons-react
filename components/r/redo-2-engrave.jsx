import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/b7sn9gb_t.css';
import '../../css/a/aig-dbq-n.css';
import '../../css/b/btak0hk8u.css';
import '../../css/p/phupejbje.css';
import '../../css/o/oqv7ebbvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="b7sn9gb_t wm-k"/><path class="aig-dbq-n wm-a"/><path class="btak0hk8u wm-shadow"/><path class="phupejbje wm-k"/><path class="oqv7ebbvz wm-a"/></g>`,
		"fallback": "withicons:redo-2-engrave",
	});
}

export default Component;
