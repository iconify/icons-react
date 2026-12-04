import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b2mos61wy.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nyntozbkh.css';
import '../../css/x/xeohr_bxq.css';
import '../../css/b/bo1-jj6up.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b2mos61wy secondary"/><g class="dt0cm9dhy primary"><path class="nyntozbkh"/><path class="xeohr_bxq"/><path class="bo1-jj6up"/></g>`,
		"fallback": "iconaut:outlet-type-c-duo",
	});
}

export default Component;
