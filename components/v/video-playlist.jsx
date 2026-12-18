import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_h9f9bsb.css';
import '../../css/f/fb9bidc5z.css';
import '../../css/u/u8gkuv4uz.css';
import '../../css/f/fpvldyxst.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g_h9f9bsb"/><path class="fb9bidc5z"/><path class="u8gkuv4uz"/><path class="fpvldyxst"/></g>`,
		"fallback": "biskit:video-playlist",
	});
}

export default Component;
