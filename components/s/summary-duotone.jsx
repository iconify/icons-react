import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xbgffdcuf.css';
import '../../css/h/htdukfb5u.css';
import '../../css/v/vsu5byrtj.css';
import '../../css/k/kpxkm3bwu.css';
import '../../css/k/kaw0t2bnl.css';
import '../../css/b/bh4i9zb7a.css';
import '../../css/t/t_9he3b8t.css';
import '../../css/u/u8sr0jbwl.css';
import '../../css/s/s13ysjbyf.css';
import '../../css/j/jnotjrbwj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xbgffdcuf"/><path class="htdukfb5u"/><path class="vsu5byrtj"/><path class="kpxkm3bwu"/><path class="kaw0t2bnl"/><path class="bh4i9zb7a"/><path class="t_9he3b8t"/><path class="u8sr0jbwl"/><path class="s13ysjbyf"/><path class="jnotjrbwj"/></g>`,
		"fallback": "kineticons:summary-duotone",
	});
}

export default Component;
