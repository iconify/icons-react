import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_cyjh5hd.css';
import '../../css/x/xjk4qmf1x.css';
import '../../css/t/ttgoxkbcm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n_cyjh5hd"><path class="xjk4qmf1x"/><path class="ttgoxkbcm"/></g>`,
		"fallback": "fmicon:bootstrap-twotone",
	});
}

export default Component;
