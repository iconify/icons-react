import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mo2kmkb0l.css';
import '../../css/p/p5lsv9_3h.css';
import '../../css/h/holu1ygez.css';
import '../../css/a/apjjqqquy.css';
import '../../css/y/yw2wdncae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mo2kmkb0l"/><path class="p5lsv9_3h"/><path class="holu1ygez"/><path class="apjjqqquy"/><path class="yw2wdncae"/></g>`,
		"fallback": "fmicon:card-pos-broken",
	});
}

export default Component;
