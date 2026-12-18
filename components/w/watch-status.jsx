import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/qtwquygss.css';
import '../../css/t/t8xqp-bgo.css';
import '../../css/x/xfj171wjv.css';
import '../../css/z/zarn6nizk.css';
import '../../css/y/yhwvyubou.css';
import '../../css/j/j89rp0c_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="qtwquygss"/><path class="t8xqp-bgo"/><path class="xfj171wjv"/><path class="zarn6nizk"/><path class="yhwvyubou"/><path class="j89rp0c_w"/></g>`,
		"fallback": "biskit:watch-status",
	});
}

export default Component;
