import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rswht_h5r.css';
import '../../css/d/dznc_wluh.css';
import '../../css/j/jvzejtoax.css';
import '../../css/z/zlynojbwo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rswht_h5r"/><path class="dznc_wluh"/><path class="jvzejtoax"/><path class="zlynojbwo"/></g>`,
		"fallback": "fmicon:electricity-broken",
	});
}

export default Component;
