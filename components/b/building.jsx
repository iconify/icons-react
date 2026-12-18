import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/k/k_sscx1ru.css';
import '../../css/q/q8cs1ibul.css';
import '../../css/l/ljk70sb6w.css';
import '../../css/n/nxb7xfbbq.css';
import '../../css/y/y3isvyb6v.css';
import '../../css/s/srl1y_bbb.css';
import '../../css/y/yftw4cavu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="k_sscx1ru"/><path class="q8cs1ibul"/><path class="ljk70sb6w"/><path class="nxb7xfbbq"/><path class="y3isvyb6v"/><path class="srl1y_bbb"/><path class="yftw4cavu"/></g>`,
		"fallback": "biskit:building",
	});
}

export default Component;
