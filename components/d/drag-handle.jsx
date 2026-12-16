import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/y/ym2h4abgn.css';
import '../../css/b/bn_3u_bjk.css';
import '../../css/j/jx01embls.css';
import '../../css/i/ienanyb6t.css';
import '../../css/s/s8xdh2b4p.css';
import '../../css/s/s5mkv3bal.css';
import '../../css/g/g6_c-e-cd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="wm-shadow ym2h4abgn"/><path class="bn_3u_bjk"/><path class="jx01embls"/><path class="ienanyb6t"/><path class="s8xdh2b4p"/><path class="s5mkv3bal wm-shine"/><path class="g6_c-e-cd wm-deco"/></g>`,
		"fallback": "withicons-sticker:drag-handle",
	});
}

export default Component;
