import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pq8jq1bvr.css';
import '../../css/d/dc5wpccoq.css';
import '../../css/p/pjqa07bbp.css';
import '../../css/s/skqzgzjwd.css';
import '../../css/z/z59j-ib0g.css';
import '../../css/w/w_xkojbnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="pq8jq1bvr"/><path class="dc5wpccoq wm-shine"/><path class="pjqa07bbp wm-k"/><path class="skqzgzjwd wm-a"/><path class="wm-s z59j-ib0g"/><path class="w_xkojbnp wm-deco"/></g>`,
		"fallback": "withicons-kawaii:toggle-right",
	});
}

export default Component;
