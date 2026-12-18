import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kj_g7_bka.css';
import '../../css/n/neiy6hbeb.css';
import '../../css/z/zlc73tbzk.css';
import '../../css/o/ok219mbzl.css';
import '../../css/j/jzcm0vbrk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="kj_g7_bka"/><line x1="7.25" x2="16.75" y1="7.5" y2="7.5"/><path class="neiy6hbeb"/><line x1="12" x2="12" y1="12.25" y2="14.25"/><path class="zlc73tbzk"/><rect class="ok219mbzl"/><rect class="jzcm0vbrk"/></g>`,
		"fallback": "nodo:wan",
	});
}

export default Component;
