import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/z59met0gm.css';
import '../../css/k/kd_qu9bny.css';
import '../../css/j/jk3u1072r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="z59met0gm"/><path class="z59met0gm"/><path class="kd_qu9bny"/><path class="jk3u1072r"/></g>`,
		"fallback": "biskit:code",
	});
}

export default Component;
