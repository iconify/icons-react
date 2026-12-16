import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/w/wqee9ib6e.css';
import '../../css/w/wmbcwccqy.css';
import '../../css/f/f2p8kcgwb.css';
import '../../css/h/hzi_bfb1r.css';
import '../../css/v/vcsb5ccgw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="wqee9ib6e"/><path class="wmbcwccqy"/><path class="f2p8kcgwb"/><path class="hzi_bfb1r"/><path class="vcsb5ccgw"/></g>`,
		"fallback": "withicons-retro:folder-archive",
	});
}

export default Component;
