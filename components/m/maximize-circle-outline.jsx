import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ufp2z7bzd.css';
import '../../css/k/k88thotvv.css';
import '../../css/p/psgpy-bwh.css';
import '../../css/x/xpvtpgbpm.css';
import '../../css/e/efjjo9oux.css';
import '../../css/e/e7jpjcclt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ufp2z7bzd"/><path class="k88thotvv"/><path class="psgpy-bwh"/><path class="xpvtpgbpm"/><path class="efjjo9oux"/><path class="e7jpjcclt"/></g>`,
		"fallback": "fmicon:maximize-circle-outline",
	});
}

export default Component;
