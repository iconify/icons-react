import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kz0poziid.css';
import '../../css/f/f_c6ixbuh.css';
import '../../css/d/djlffebwd.css';
import '../../css/k/kew4utq_e.css';
import '../../css/y/yz0c0hbry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kz0poziid"/><path class="f_c6ixbuh"/><path class="djlffebwd"/><path class="kew4utq_e"/><path class="yz0c0hbry"/></g>`,
		"fallback": "fmicon:milk-outline",
	});
}

export default Component;
