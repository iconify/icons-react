import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yiwd_gn-b.css';
import '../../css/h/h1ajs4b-u.css';
import '../../css/f/fz-v0sr0z.css';
import '../../css/p/p_uv4-vul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yiwd_gn-b"/><path class="h1ajs4b-u"/><path class="fz-v0sr0z"/><path class="p_uv4-vul"/></g>`,
		"fallback": "kubai-line:git-merge-conflict",
	});
}

export default Component;
