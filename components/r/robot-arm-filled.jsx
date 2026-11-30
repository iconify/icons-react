import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/lmi06cb7u.css';
import '../../css/u/uz712lkhi.css';
import '../../css/p/pc42lgbts.css';
import '../../css/u/uz0xarbvo.css';
import '../../css/i/i4aj8ebgz.css';
import '../../css/i/iq2t2nb8l.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGGjgICbyH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lmi06cb7u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uz712lkhi"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pc42lgbts"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uz0xarbvo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="i4aj8ebgz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="iq2t2nb8l"/></g></mask><rect mask="url(#SVGGjgICbyH)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:robot-arm-filled",
	});
}

export default Component;
