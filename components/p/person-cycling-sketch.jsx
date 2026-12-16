import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/u9eyt3bxo.css';
import '../../css/y/yehhqybxp.css';
import '../../css/x/xvwqlpg7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="u9eyt3bxo wm-a"/><path class="wm-k yehhqybxp"/><path class="wm-a xvwqlpg7x"/></g>`,
		"fallback": "withicons:person-cycling-sketch",
	});
}

export default Component;
