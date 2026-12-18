import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ip1obgbcd.css';
import '../../css/a/aqhok2bbj.css';
import '../../css/g/gfhak7blg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ip1obgbcd"/><circle class="aqhok2bbj"/><path class="gfhak7blg"/></g>`,
		"fallback": "biskit:at",
	});
}

export default Component;
