import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wu1_xpb8e.css';
import '../../css/z/zynrgfy0j.css';
import '../../css/q/q-nc3tb8r.css';
import '../../css/s/s1dzf1bkt.css';
import '../../css/q/qn2xl1bit.css';
import '../../css/v/vz42blb8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-shadow wu1_xpb8e"/><path class="wm-k zynrgfy0j"/><path class="q-nc3tb8r wm-k"/><path class="s1dzf1bkt wm-k"/><path class="qn2xl1bit wm-k"/><path class="vz42blb8a wm-shine"/>`,
		"fallback": "withicons-pastel:hand-metal",
	});
}

export default Component;
