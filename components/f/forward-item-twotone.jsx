import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ly5-os_2r.css';
import '../../css/j/jess_dncc.css';
import '../../css/s/skad7fb9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ly5-os_2r"/><path class="jess_dncc"/><path class="skad7fb9c"/></g>`,
		"fallback": "fmicon:forward-item-twotone",
	});
}

export default Component;
