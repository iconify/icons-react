import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/xblw1gbzo.css';
import '../../css/d/d2s-_3btm.css';
import '../../css/n/n0obqcbyy.css';
import '../../css/u/uydo03zzs.css';
import '../../css/s/s-wp-xbnb.css';
import '../../css/j/je8utn8_z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco xblw1gbzo"/><path class="d2s-_3btm wm-deco"/><path class="n0obqcbyy wm-k"/><path class="uydo03zzs wm-a"/><path class="s-wp-xbnb wm-k"/><path class="je8utn8_z wm-a"/></g>`,
		"fallback": "withicons:text-quote-blueprint",
	});
}

export default Component;
