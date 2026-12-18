import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pc54wnbza.css';
import '../../css/u/ub9dw2zhh.css';
import '../../css/e/ehbnl9-xp.css';
import '../../css/y/yqy_0abzx.css';
import '../../css/x/xhz5rjb9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pc54wnbza"/><path class="ub9dw2zhh"/><path class="ehbnl9-xp"/><path class="yqy_0abzx"/><path class="xhz5rjb9a"/></g>`,
		"fallback": "kubai-line:user-round-lock",
	});
}

export default Component;
