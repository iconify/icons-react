import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/ao_c3l20n.css';
import '../../css/k/kugfi6kzd.css';
import '../../css/a/a1oj2rbhk.css';
import '../../css/y/yi2ygfbgc.css';
import '../../css/c/cmt_ffvsw.css';
import '../../css/i/i1g1qkwrt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ao_c3l20n"/><path class="kugfi6kzd wm-shine"/><path class="a1oj2rbhk wm-k"/><path class="wm-a yi2ygfbgc"/><path class="cmt_ffvsw wm-s"/><path class="i1g1qkwrt wm-deco"/></g>`,
		"fallback": "withicons-kawaii:tickets-plane",
	});
}

export default Component;
