import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/ziwcqc7vh.css';
import '../../css/x/xf3ue68dn.css';
import '../../css/x/x4fg8gu4x.css';
import '../../css/j/jqbjbyh7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ziwcqc7vh"/><path class="wm-k xf3ue68dn"/><path class="wm-k x4fg8gu4x"/><path class="jqbjbyh7a wm-a"/></g>`,
		"fallback": "withicons:boxing-glove-sketch",
	});
}

export default Component;
