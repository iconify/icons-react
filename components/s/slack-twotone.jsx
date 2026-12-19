import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/t-yz2w7ca.css';
import '../../css/c/ct0lekbsx.css';
import '../../css/e/ern39ybku.css';
import '../../css/p/p1p0sccri.css';
import '../../css/j/jhi_o5ioo.css';
import '../../css/v/vn-0anjrs.css';
import '../../css/v/vfur5-j8t.css';
import '../../css/r/rmb97ckzl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="t-yz2w7ca"/><path class="ct0lekbsx"/><path class="ern39ybku"/><path class="p1p0sccri"/><path class="jhi_o5ioo"/><path class="vn-0anjrs"/><path class="vfur5-j8t"/><path class="rmb97ckzl"/></g>`,
		"fallback": "fmicon:slack-twotone",
	});
}

export default Component;
