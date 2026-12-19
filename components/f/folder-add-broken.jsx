import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tg9x-ybvq.css';
import '../../css/u/uulo2fbua.css';
import '../../css/z/zh8nijl8a.css';
import '../../css/t/tljhglbsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="tg9x-ybvq"/><path class="uulo2fbua"/><path class="zh8nijl8a"/><path class="tljhglbsn"/></g>`,
		"fallback": "fmicon:folder-add-broken",
	});
}

export default Component;
