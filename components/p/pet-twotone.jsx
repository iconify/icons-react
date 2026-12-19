import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrn231b_g.css';
import '../../css/e/ehhk81bsp.css';
import '../../css/t/tj_25abfb.css';
import '../../css/q/qtbwgnbxs.css';
import '../../css/b/br15trb9d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrn231b_g"/><path class="ehhk81bsp"/><path class="tj_25abfb"/><path class="qtbwgnbxs"/><path class="br15trb9d"/></g>`,
		"fallback": "fmicon:pet-twotone",
	});
}

export default Component;
