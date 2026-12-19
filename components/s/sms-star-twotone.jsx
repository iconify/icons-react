import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ayz_px69o.css';
import '../../css/e/et7bcebbf.css';
import '../../css/s/sv6hbzbzi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ayz_px69o"/><path class="et7bcebbf"/><path class="sv6hbzbzi"/></g>`,
		"fallback": "fmicon:sms-star-twotone",
	});
}

export default Component;
