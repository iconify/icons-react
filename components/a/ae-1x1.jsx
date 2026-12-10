import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nogccpbpr.css';
import '../../css/a/aw9rmcz9o.css';
import '../../css/z/zaosl5byf.css';
import '../../css/a/a-wqykufj.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nogccpbpr"/><path class="aw9rmcz9o"/><path class="zaosl5byf"/><path class="a-wqykufj"/>`,
		"fallback": "flag:ae-1x1",
	});
}

export default Component;
