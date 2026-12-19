import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/dj0b0gxzy.css';
import '../../css/o/oiaffgshw.css';
import '../../css/k/kbeqxrbhv.css';
import '../../css/i/it_edguwx.css';
import '../../css/s/s9u-ycmww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="dj0b0gxzy"/><path class="oiaffgshw"/><path class="kbeqxrbhv"/><path class="kbeqxrbhv"/><path class="it_edguwx"/><path class="s9u-ycmww"/></g>`,
		"fallback": "fmicon:routing-broken",
	});
}

export default Component;
