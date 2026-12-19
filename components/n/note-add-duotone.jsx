import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/i_a9v8bqs.css';
import '../../css/a/aj72ruwua.css';
import '../../css/v/v8_eyvo5v.css';
import '../../css/e/e454u6aam.css';
import '../../css/y/yu1d03j5m.css';
import '../../css/x/xb9nbbcuq.css';
import '../../css/f/f2vdelbay.css';
import '../../css/b/b41oqkbqv.css';
import '../../css/h/hwk8_5l5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="i_a9v8bqs"/><path class="aj72ruwua"/><path class="v8_eyvo5v"/><path class="e454u6aam"/></g><path class="yu1d03j5m"/><path class="xb9nbbcuq"/><path class="f2vdelbay"/><path class="b41oqkbqv"/><path class="hwk8_5l5m"/></g>`,
		"fallback": "fmicon:note-add-duotone",
	});
}

export default Component;
