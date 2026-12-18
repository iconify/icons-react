import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skt8xiv2c.css';
import '../../css/m/m3s1ukb7x.css';
import '../../css/h/hm9sqacoz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="skt8xiv2c"/><circle class="m3s1ukb7x"/><path class="hm9sqacoz"/><line x1="7.5" x2="16.5" y1="17" y2="17"/></g>`,
		"fallback": "nodo:payroll",
	});
}

export default Component;
