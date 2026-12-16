import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xi8rysb6o.css';
import '../../css/i/i99348b0z.css';
import '../../css/z/zy-fzpuuq.css';
import '../../css/v/v376v723u.css';
import '../../css/n/nh-0e_bol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="xi8rysb6o"/><path class="i99348b0z wm-shine"/><path class="wm-k zy-fzpuuq"/><path class="v376v723u wm-a"/><path class="nh-0e_bol wm-s"/></g>`,
		"fallback": "withicons-kawaii:plum-blossom",
	});
}

export default Component;
