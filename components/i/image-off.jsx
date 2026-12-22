import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tep2v5ble.css';
import '../../css/r/rpa0txgxl.css';
import '../../css/g/g9it8fbrj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="tep2v5ble"/><path class="rpa0txgxl"/><path class="g9it8fbrj"/></g>`,
		"fallback": "matita:image-off",
	});
}

export default Component;
