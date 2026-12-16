import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/doj9fhgbh.css';
import '../../css/o/o78ou1biw.css';
import '../../css/n/nbtnjvy8y.css';
import '../../css/n/n515_gb4z.css';
import '../../css/z/zw6ateyqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="doj9fhgbh"/><path class="o78ou1biw wm-shine"/><path class="nbtnjvy8y wm-k"/><path class="n515_gb4z wm-a"/><path class="wm-deco zw6ateyqv"/></g>`,
		"fallback": "withicons-kawaii:calendar-plus",
	});
}

export default Component;
