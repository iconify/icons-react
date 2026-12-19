import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/ggens-bsq.css';
import '../../css/l/l-fj6k0dp.css';
import '../../css/m/mzkczby5j.css';
import '../../css/c/c1rwxzx9d.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ggens-bsq"/><path class="l-fj6k0dp"/><path class="mzkczby5j"/><path class="c1rwxzx9d"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:mask-3-broken",
	});
}

export default Component;
