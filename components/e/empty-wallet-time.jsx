import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bj87u5bkd.css';
import '../../css/a/aibm0wqma.css';
import '../../css/m/m6ci-bbii.css';
import '../../css/v/vg9otabsr.css';
import '../../css/a/aad9zxbur.css';
import '../../css/j/jx2saif0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bj87u5bkd"/><path class="aibm0wqma"/><path class="m6ci-bbii"/><path class="vg9otabsr"/><path class="aad9zxbur"/><path class="jx2saif0h"/></g>`,
		"fallback": "fmicon:empty-wallet-time",
	});
}

export default Component;
