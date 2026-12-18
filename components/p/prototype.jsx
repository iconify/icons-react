import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zwt-brbbp.css';
import '../../css/s/sdn9cibxw.css';
import '../../css/p/p01dnu77i.css';
import '../../css/l/lcbx2rfyx.css';
import '../../css/c/cprqg6aah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="zwt-brbbp"/><rect class="sdn9cibxw"/><path class="p01dnu77i"/><path class="lcbx2rfyx"/><circle class="cprqg6aah"/></g>`,
		"fallback": "nodo:prototype",
	});
}

export default Component;
