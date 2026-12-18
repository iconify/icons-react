import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fb9bidc5z.css';
import '../../css/u/u8gkuv4uz.css';
import '../../css/b/b9-dw3zuo.css';
import '../../css/e/efm5mjrzk.css';
import '../../css/w/wsi012fau.css';
import '../../css/z/zp75gacwz.css';
import '../../css/f/fpdzcjswq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fb9bidc5z"/><path class="u8gkuv4uz"/><path class="b9-dw3zuo"/><path class="efm5mjrzk"/><path class="wsi012fau"/><path class="zp75gacwz"/><path class="fpdzcjswq"/></g>`,
		"fallback": "biskit:music-playlist",
	});
}

export default Component;
