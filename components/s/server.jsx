import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/al8mucqsy.css';
import '../../css/y/yhudh1mhj.css';
import '../../css/j/j9dbowghp.css';
import '../../css/g/g_jx2pw-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="al8mucqsy"/><rect class="yhudh1mhj"/><line x1="6.5" x2="10" y1="6.5" y2="6.5"/><circle class="j9dbowghp"/><line x1="6.5" x2="10" y1="17.5" y2="17.5"/><circle class="g_jx2pw-z"/></g>`,
		"fallback": "nodo:server",
	});
}

export default Component;
