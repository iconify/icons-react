import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i6f4-9pph.css';
import '../../css/q/qz-yftinl.css';
import '../../css/g/g32-_bcuj.css';
import '../../css/u/uguj2pb7a.css';
import '../../css/z/zaafh0qaj.css';
import '../../css/k/ku1wz5noi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i6f4-9pph"/><path class="qz-yftinl"/><path class="g32-_bcuj"/><path class="uguj2pb7a"/><path class="zaafh0qaj"/><path class="ku1wz5noi"/></g>`,
		"fallback": "fmicon:brifecase-tick-broken",
	});
}

export default Component;
