import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wced9ebpw.css';
import '../../css/l/l4gzgmrup.css';
import '../../css/i/i59403bmj.css';
import '../../css/z/zpqr2acos.css';
import '../../css/j/j-66-6b7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wced9ebpw"/><path class="l4gzgmrup"/><path class="i59403bmj"/><path class="zpqr2acos"/><path class="j-66-6b7w"/></g>`,
		"fallback": "fmicon:weight-essetional-broken",
	});
}

export default Component;
