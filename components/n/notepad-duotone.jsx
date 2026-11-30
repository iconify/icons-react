import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r4cnfx6ik.css';
import '../../css/l/ltdjzkb0f.css';
import '../../css/r/rc20j6byk.css';
import '../../css/z/zj5-oobfa.css';
import '../../css/j/jn24arf4i.css';
import '../../css/m/mvm7r4bea.css';
import '../../css/y/yd9az-bht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r4cnfx6ik"/><path class="ltdjzkb0f"/><path class="rc20j6byk"/><path class="zj5-oobfa"/><path class="r4cnfx6ik"/><path class="jn24arf4i"/><path class="mvm7r4bea"/><path class="yd9az-bht"/></g>`,
		"fallback": "kineticons:notepad-duotone",
	});
}

export default Component;
