import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/d9nebssfw.css';
import '../../css/k/kn21p-bsc.css';
import '../../css/f/flc--1gvx.css';
import '../../css/b/bfbmtxb-m.css';
import '../../css/v/viy8wqbpe.css';
import '../../css/g/ghcq3vt4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="d9nebssfw"/><path class="kn21p-bsc"/><path class="flc--1gvx wm-shine"/><path class="bfbmtxb-m wm-k"/><path class="viy8wqbpe wm-a"/><path class="ghcq3vt4r wm-deco"/></g>`,
		"fallback": "withicons-kawaii:avatar-bear",
	});
}

export default Component;
