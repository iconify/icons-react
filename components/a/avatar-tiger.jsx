import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/y3rfirbra.css';
import '../../css/k/kn21p-bsc.css';
import '../../css/i/i868m9inp.css';
import '../../css/s/siw-bibdv.css';
import '../../css/v/vj1bmm--s.css';
import '../../css/a/a0o9nky4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="y3rfirbra"/><path class="kn21p-bsc"/><path class="i868m9inp wm-shine"/><path class="siw-bibdv wm-k"/><path class="vj1bmm--s wm-a"/><path class="a0o9nky4v wm-deco"/></g>`,
		"fallback": "withicons-kawaii:avatar-tiger",
	});
}

export default Component;
