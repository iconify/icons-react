import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tmh6prbxg.css';
import '../../css/b/bz80q6bga.css';
import '../../css/b/bvgh45vtc.css';
import '../../css/k/k6i3cybou.css';
import '../../css/z/zls9-obrc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="tmh6prbxg"/><path class="bz80q6bga wm-shine"/><path class="bvgh45vtc wm-k"/><path class="k6i3cybou wm-a"/><path class="wm-deco zls9-obrc"/></g>`,
		"fallback": "withicons-kawaii:shopping-cart-plus",
	});
}

export default Component;
