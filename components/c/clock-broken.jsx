import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gj_u6z0wa.css';
import '../../css/m/m3ih5eh4b.css';
import '../../css/q/qjdf7b4an.css';
import '../../css/j/jpydzubhy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gj_u6z0wa"/><path class="m3ih5eh4b"/><path class="qjdf7b4an"/><path class="jpydzubhy"/></g>`,
		"fallback": "fmicon:clock-broken",
	});
}

export default Component;
