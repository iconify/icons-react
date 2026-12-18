import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ihtetgbui.css';
import '../../css/z/zmde40anv.css';
import '../../css/m/m1a_h-bns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ihtetgbui"/><path class="zmde40anv"/><path class="m1a_h-bns"/></g>`,
		"fallback": "biskit:stream",
	});
}

export default Component;
