import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ysw1mtbao.css';
import '../../css/a/abcpc2f-y.css';
import '../../css/w/w95k5cbmr.css';
import '../../css/i/impmg7bdv.css';
import '../../css/u/un_7lobto.css';
import '../../css/z/zeymg9b_w.css';
import '../../css/p/pi24rxbae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-shadow ysw1mtbao"/><path class="abcpc2f-y wm-k"/><path class="w95k5cbmr wm-k"/><path class="impmg7bdv wm-k"/><path class="un_7lobto wm-k"/><path class="wm-k zeymg9b_w"/><path class="pi24rxbae wm-shine"/>`,
		"fallback": "withicons-pastel:redo-2",
	});
}

export default Component;
