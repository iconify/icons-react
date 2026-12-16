import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/flgivhhnf.css';
import '../../css/e/ecvkv63sv.css';
import '../../css/v/vu1ihez9i.css';
import '../../css/n/nw9gdghab.css';
import '../../css/i/i6pswlb3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="flgivhhnf wm-k"/><path class="ecvkv63sv wm-shadow"/><path class="vu1ihez9i wm-k"/><path class="nw9gdghab wm-a"/><path class="i6pswlb3k wm-k"/></g>`,
		"fallback": "withicons:surfboard-engrave",
	});
}

export default Component;
