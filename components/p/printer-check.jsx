import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wd8yg6brg.css';
import '../../css/b/b82opyb1o.css';
import '../../css/x/xq623ibgp.css';
import '../../css/x/xxhy4fpzo.css';
import '../../css/y/y2p69jbbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wd8yg6brg"/><path class="b82opyb1o wm-shine"/><path class="wm-k xq623ibgp"/><path class="wm-a xxhy4fpzo"/><path class="wm-s y2p69jbbs"/></g>`,
		"fallback": "withicons-kawaii:printer-check",
	});
}

export default Component;
