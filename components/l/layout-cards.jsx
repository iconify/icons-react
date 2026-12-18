import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/al8mucqsy.css';
import '../../css/s/sva8q7-hk.css';
import '../../css/y/yhudh1mhj.css';
import '../../css/o/os2sj81xa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="al8mucqsy"/><circle class="sva8q7-hk"/><line x1="10" x2="17.25" y1="6.5" y2="6.5"/><rect class="yhudh1mhj"/><circle class="os2sj81xa"/><line x1="10" x2="17.25" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:layout-cards",
	});
}

export default Component;
