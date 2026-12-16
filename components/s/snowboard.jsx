import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dv6322cnb.css';
import '../../css/u/usqn9wawj.css';
import '../../css/x/xy18y0i3u.css';
import '../../css/k/k-adh7b1t.css';
import '../../css/j/jt7af5blf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="dv6322cnb"/><path class="usqn9wawj wm-shine"/><path class="wm-k xy18y0i3u"/><path class="k-adh7b1t wm-a"/><path class="jt7af5blf wm-deco"/></g>`,
		"fallback": "withicons-kawaii:snowboard",
	});
}

export default Component;
