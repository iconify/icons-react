import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i5ruhlb9z.css';
import '../../css/o/ok98w9teo.css';
import '../../css/m/msz3l99dz.css';
import '../../css/n/n79pywbhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="i5ruhlb9z"/><rect class="ok98w9teo"/><rect class="msz3l99dz"/><circle class="n79pywbhb"/></g>`,
		"fallback": "nodo:nas",
	});
}

export default Component;
