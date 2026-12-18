import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i9dx5hbpg.css';
import '../../css/s/syk0jcbjv.css';
import '../../css/l/lpnl7_bii.css';
import '../../css/m/m-kd5tawo.css';
import '../../css/t/t4i0cybju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="i9dx5hbpg"/><circle class="syk0jcbjv"/><path class="lpnl7_bii"/><rect class="m-kd5tawo"/><circle class="t4i0cybju"/></g>`,
		"fallback": "nodo:gimbal",
	});
}

export default Component;
