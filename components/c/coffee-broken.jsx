import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rl85iod8s.css';
import '../../css/n/nck8-hj0g.css';
import '../../css/i/iddczfbmw.css';
import '../../css/b/b_ximwbyo.css';
import '../../css/s/snau9g3tm.css';
import '../../css/y/y4kdfxb7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rl85iod8s"/><path class="nck8-hj0g"/><path class="iddczfbmw"/><path class="b_ximwbyo"/><path class="snau9g3tm"/><path class="y4kdfxb7a"/></g>`,
		"fallback": "fmicon:coffee-broken",
	});
}

export default Component;
