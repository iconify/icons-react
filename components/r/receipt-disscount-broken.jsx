import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u_83epb_i.css';
import '../../css/y/yd8a-9b6e.css';
import '../../css/r/r6b43ob4t.css';
import '../../css/j/jk_fp4bwe.css';
import '../../css/x/xnjubt8rw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u_83epb_i"/><path class="yd8a-9b6e"/><path class="r6b43ob4t"/><path class="jk_fp4bwe"/><path class="xnjubt8rw"/></g>`,
		"fallback": "fmicon:receipt-disscount-broken",
	});
}

export default Component;
