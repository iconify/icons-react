import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/e282uuxui.css';
import '../../css/v/vk86y5pxk.css';
import '../../css/k/komqgq6oy.css';
import '../../css/u/uqow6-bbe.css';
import '../../css/x/xpns48clx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="e282uuxui wm-k"/><path class="vk86y5pxk wm-k"/><path class="komqgq6oy wm-a"/><path class="uqow6-bbe wm-a"/><path class="wm-s xpns48clx"/></g>`,
		"fallback": "withicons:avatar-monster-fluffy-sketch",
	});
}

export default Component;
