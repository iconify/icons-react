import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/atf5g46ud.css';
import '../../css/l/l2n8eznpc.css';
import '../../css/n/n3lu8jj2b.css';
import '../../css/x/xgvn9epcx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="atf5g46ud"/><path class="l2n8eznpc"/><path class="l2n8eznpc"/><path class="n3lu8jj2b"/><path class="xgvn9epcx"/></g>`,
		"fallback": "kineticons:tablet-phone-duotone",
	});
}

export default Component;
