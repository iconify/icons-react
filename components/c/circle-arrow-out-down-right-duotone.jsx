import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iv34hpbqf.css';
import '../../css/s/sm1f0acmo.css';
import '../../css/i/ikue9ebiw.css';
import '../../css/r/ribw8dbrl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="iv34hpbqf"/><path class="sm1f0acmo"/><path class="ikue9ebiw"/><path class="ribw8dbrl"/></g>`,
		"fallback": "kineticons:circle-arrow-out-down-right-duotone",
	});
}

export default Component;
