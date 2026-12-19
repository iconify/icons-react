import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u148y6bbs.css';
import '../../css/r/r5fh8hb_m.css';
import '../../css/z/zsp4_0b9l.css';
import '../../css/t/tudutckwn.css';
import '../../css/t/tttoambcj.css';
import '../../css/i/i38xw1bci.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="u148y6bbs"><path class="r5fh8hb_m"/><path class="zsp4_0b9l"/><path class="tudutckwn"/><path class="tttoambcj"/><path class="i38xw1bci"/></g>`,
		"fallback": "fmicon:bill-broken",
	});
}

export default Component;
