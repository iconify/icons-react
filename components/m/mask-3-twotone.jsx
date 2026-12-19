import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/f/f2q2ctb6s.css';
import '../../css/l/l-fj6k0dp.css';
import '../../css/m/mzkczby5j.css';
import '../../css/c/c1rwxzx9d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ey-iqibqg"/><g class="n52mgrb1s"><path class="f2q2ctb6s"/><path class="l-fj6k0dp"/><path class="mzkczby5j"/><path class="c1rwxzx9d"/></g></g>`,
		"fallback": "fmicon:mask-3-twotone",
	});
}

export default Component;
