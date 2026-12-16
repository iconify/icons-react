import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mnwd-aboc.css';
import '../../css/a/ab8p1kbwf.css';
import '../../css/v/vo9yz4blb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="mnwd-aboc wm-k"/><path class="ab8p1kbwf wm-k"/><path class="vo9yz4blb wm-a"/></g>`,
		"fallback": "withicons:bluetooth-connected-sketch",
	});
}

export default Component;
