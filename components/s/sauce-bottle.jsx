import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sf11qv_ix.css';
import '../../css/a/aikp6cscc.css';
import '../../css/s/s7pk5dbjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sf11qv_ix"/><rect class="aikp6cscc"/><path class="s7pk5dbjy"/></g>`,
		"fallback": "nodo:sauce-bottle",
	});
}

export default Component;
