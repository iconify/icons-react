import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tx621obkc.css';
import '../../css/y/y1zkx373c.css';
import '../../css/k/kbjsr6iku.css';
import '../../css/q/qu52szbqf.css';
import '../../css/l/lcf9vhbqw.css';
import '../../css/o/oaj3yyb3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tx621obkc"/><path class="y1zkx373c"/><path class="kbjsr6iku"/><path class="qu52szbqf"/><path class="lcf9vhbqw"/><path class="oaj3yyb3s"/></g>`,
		"fallback": "kubai-line:tram",
	});
}

export default Component;
