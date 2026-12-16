import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p9nkdvb-z.css';
import '../../css/a/a5sjycc9u.css';
import '../../css/k/kw3gfbb5w.css';
import '../../css/i/i67jxkbgq.css';
import '../../css/h/hj_thxpeg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="p9nkdvb-z"/><path class="a5sjycc9u wm-k"/><path class="kw3gfbb5w wm-a"/><path class="i67jxkbgq wm-k"/><path class="hj_thxpeg wm-a"/></g>`,
		"fallback": "withicons:castle-sketch",
	});
}

export default Component;
