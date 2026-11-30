import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rvy48f4su.css';
import '../../css/f/fa12uzbhr.css';
import '../../css/p/posl6sb9a.css';
import '../../css/q/q8jp5sbvo.css';
import '../../css/l/lbs696vkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG3x1yPers" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rvy48f4su"/></mask><g mask="url(#SVG3x1yPers)"><path class="fa12uzbhr"/></g><path class="posl6sb9a"/><path class="q8jp5sbvo"/><path class="lbs696vkk"/></g>`,
		"fallback": "kineticons:fuel-filled",
	});
}

export default Component;
