import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cygf_7btp.css';
import '../../css/j/jx1lq4bxc.css';
import '../../css/j/jm--nwn9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="cygf_7btp wm-k"/><path class="jx1lq4bxc wm-a"/><path class="jm--nwn9y wm-deco"/></g>`,
		"fallback": "withicons-kawaii:a-arrow-down",
	});
}

export default Component;
