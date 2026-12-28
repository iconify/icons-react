import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/s/smjdh7ewc.css';
import '../../css/j/jpt1ktb9o.css';
import '../../css/u/ug1dfgcfn.css';
import '../../css/l/lg59-ybgl.css';
import '../../css/n/nygep4qyg.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="smjdh7ewc"/><path class="jpt1ktb9o"/><path class="ug1dfgcfn"/><path class="lg59-ybgl"/><path class="nygep4qyg"/>`,
		"fallback": "flag:ss-1x1",
	});
}

export default Component;
