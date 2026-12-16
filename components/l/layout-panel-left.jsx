import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/b/b9hx71bwe.css';
import '../../css/j/jfgulvb9q.css';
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
		"content": `<g class="dkv48acbf"><path class="b9hx71bwe"/><path class="jfgulvb9q wm-shine"/><path class="g_4pykb_t wm-k"/><path class="gzwijwbmv wm-a"/></g>`,
		"fallback": "withicons-kawaii:layout-panel-left",
	});
}

export default Component;
