import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eeo633mzp.css';
import '../../css/p/posl6sb9a.css';
import '../../css/q/q8jp5sbvo.css';
import '../../css/l/lbs696vkk.css';
import '../../css/j/jknpt4bpy.css';
import '../../css/n/ndph8ccay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eeo633mzp"/><path class="posl6sb9a"/><path class="q8jp5sbvo"/><path class="lbs696vkk"/><path class="jknpt4bpy"/><path class="ndph8ccay"/></g>`,
		"fallback": "kineticons:ev-charger-duotone",
	});
}

export default Component;
