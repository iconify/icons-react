import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/t-yz2w7ca.css';
import '../../css/n/n4n1h6bpm.css';
import '../../css/u/u9j55kb8f.css';
import '../../css/a/ayku60jgt.css';
import '../../css/j/jhi_o5ioo.css';
import '../../css/n/na_to-brs.css';
import '../../css/v/vfur5-j8t.css';
import '../../css/a/aeuftsgze.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="t-yz2w7ca"/><path class="n4n1h6bpm"/><path class="u9j55kb8f"/><path class="ayku60jgt"/><path class="jhi_o5ioo"/><path class="na_to-brs"/><path class="vfur5-j8t"/><path class="aeuftsgze"/></g>`,
		"fallback": "fmicon:slack-broken",
	});
}

export default Component;
