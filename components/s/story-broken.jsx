import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lp2p77beq.css';
import '../../css/p/p7iefbcxc.css';
import '../../css/w/wxh38zn-m.css';
import '../../css/x/xhprbss8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lp2p77beq"/><path class="p7iefbcxc"/><path class="wxh38zn-m"/><path class="xhprbss8a"/></g>`,
		"fallback": "fmicon:story-broken",
	});
}

export default Component;
