import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xezsxzbap.css';
import '../../css/c/cr754kd-c.css';
import '../../css/s/syxxx0vhy.css';
import '../../css/i/iwi7nuoxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xezsxzbap"/><path class="cr754kd-c"/><path class="syxxx0vhy"/><path class="iwi7nuoxt"/></g>`,
		"fallback": "kineticons:option-duotone",
	});
}

export default Component;
