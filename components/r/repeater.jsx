import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o9w8r7b2h.css';
import '../../css/k/kexaihbvp.css';
import '../../css/p/pkubwxh_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="o9w8r7b2h"/><line x1="12" x2="12" y1="14.5" y2="8.5"/><circle class="kexaihbvp"/><path class="pkubwxh_r"/></g>`,
		"fallback": "nodo:repeater",
	});
}

export default Component;
