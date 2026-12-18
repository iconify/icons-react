import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nu6xxnbvc.css';
import '../../css/m/mumqtpbms.css';
import '../../css/x/xn073e9wt.css';
import '../../css/d/drwl2gb5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nu6xxnbvc"/><path class="mumqtpbms"/><path class="xn073e9wt"/><path class="drwl2gb5i"/>`,
		"fallback": "pikaicons:fitness-run-duo-stroke",
	});
}

export default Component;
