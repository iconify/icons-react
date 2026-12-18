import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sizf0-fdn.css';
import '../../css/u/ucg1btbtq.css';
import '../../css/g/gbru2cc8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sizf0-fdn"/><path class="ucg1btbtq"/><circle class="gbru2cc8v"/></g>`,
		"fallback": "nodo:bottle-opener",
	});
}

export default Component;
