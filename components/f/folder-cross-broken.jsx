import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/n/n8w460b4r.css';
import '../../css/s/sat-x9bzw.css';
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
		"content": `<g class="j7fmnlb4r"><path class="n8w460b4r"/><path class="sat-x9bzw"/><path class="zh8nijl8a"/><path class="tljhglbsn"/></g>`,
		"fallback": "fmicon:folder-cross-broken",
	});
}

export default Component;
