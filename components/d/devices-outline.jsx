import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tz-oootbn.css';
import '../../css/q/qv2n8ob4d.css';
import '../../css/z/z3k6b2b5s.css';
import '../../css/g/gj-15li2m.css';
import '../../css/e/e_bmbkblk.css';
import '../../css/x/xz3u9tvob.css';
import '../../css/e/eu361mbcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tz-oootbn"/><path class="qv2n8ob4d"/><path class="z3k6b2b5s"/><path class="gj-15li2m"/><path class="e_bmbkblk"/><path class="tz-oootbn"/><path class="xz3u9tvob"/><path class="eu361mbcd"/><path class="tz-oootbn"/></g>`,
		"fallback": "fmicon:devices-outline",
	});
}

export default Component;
