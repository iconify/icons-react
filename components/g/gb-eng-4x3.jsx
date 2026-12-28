import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/c/cspbzacfq.css';
import '../../css/t/tl-j-j9mw.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="cspbzacfq"/><path class="tl-j-j9mw"/>`,
		"fallback": "flag:gb-eng-4x3",
	});
}

export default Component;
