import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qf1a50pez.css';
import '../../css/g/g7-trzb9h.css';
import '../../css/a/apkiv1b5j.css';
import '../../css/h/hj0dggb7p.css';
import '../../css/g/g-v4daclf.css';
import '../../css/j/j2txfleua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qf1a50pez"/><path class="g7-trzb9h"/><path class="apkiv1b5j"/></g><path class="hj0dggb7p"/><path class="g-v4daclf"/><path class="j2txfleua"/></g>`,
		"fallback": "fmicon:notification-bing-duotone",
	});
}

export default Component;
