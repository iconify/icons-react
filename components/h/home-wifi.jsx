import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/p/p6yjiy36t.css';
import '../../css/i/ijylvswcp.css';
import '../../css/y/yp5xnndwa.css';
import '../../css/m/mf45v8srg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="p6yjiy36t"/><path class="ijylvswcp"/><path class="yp5xnndwa"/><path class="mf45v8srg"/></g>`,
		"fallback": "biskit:home-wifi",
	});
}

export default Component;
