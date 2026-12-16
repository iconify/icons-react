import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yuw009bdb.css';
import '../../css/d/d_lzo_71p.css';
import '../../css/d/ds7g6ubqe.css';
import '../../css/s/s687eqgxs.css';
import '../../css/a/ad_dokbpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="yuw009bdb"/><path class="d_lzo_71p wm-k"/><path class="ds7g6ubqe wm-a"/><path class="s687eqgxs"/><path class="ad_dokbpz"/></g>`,
		"fallback": "withicons-kawaii:screwdriver",
	});
}

export default Component;
