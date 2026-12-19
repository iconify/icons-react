import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mhj7r0b7f.css';
import '../../css/w/wchhn9ojm.css';
import '../../css/k/km2oxtbjm.css';
import '../../css/o/om4lnzbpu.css';
import '../../css/o/oth6djvqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mhj7r0b7f"/><path class="wchhn9ojm"/><path class="km2oxtbjm"/><path class="om4lnzbpu"/><path class="oth6djvqp"/></g>`,
		"fallback": "fmicon:check-broken",
	});
}

export default Component;
