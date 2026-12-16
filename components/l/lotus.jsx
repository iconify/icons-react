import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/n/nrwcw6b5o.css';
import '../../css/a/a8nircbin.css';
import '../../css/m/mb91lackw.css';
import '../../css/a/at4511bnh.css';
import '../../css/j/jzm1zjb_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="nrwcw6b5o wm-shadow"/><path class="a8nircbin wm-shadow"/><path class="mb91lackw"/><path class="at4511bnh"/><path class="jzm1zjb_x wm-s"/></g>`,
		"fallback": "withicons-brutal:lotus",
	});
}

export default Component;
