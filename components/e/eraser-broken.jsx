import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pn9d1jbtx.css';
import '../../css/t/tc5oybbln.css';
import '../../css/d/d_ke-dnmg.css';
import '../../css/u/udwpsccib.css';
import '../../css/o/odlh506ks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pn9d1jbtx"/><path class="tc5oybbln"/><path class="d_ke-dnmg"/><path class="udwpsccib"/><path class="odlh506ks"/></g>`,
		"fallback": "fmicon:eraser-broken",
	});
}

export default Component;
