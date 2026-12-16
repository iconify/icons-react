import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w2a296d2m.css';
import '../../css/o/oz2p_2bfl.css';
import '../../css/g/g_4pykb_t.css';
import '../../css/g/gzwijwbmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w2a296d2m"/><path class="oz2p_2bfl wm-a"/><path class="g_4pykb_t"/><path class="gzwijwbmv wm-a"/></g>`,
		"fallback": "withicons:layout-panel-left-duo",
	});
}

export default Component;
