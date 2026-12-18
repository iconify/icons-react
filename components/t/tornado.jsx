import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uj62hqjrt.css';
import '../../css/g/gkdi141ng.css';
import '../../css/t/t5el3qflq.css';
import '../../css/q/qkvcyge6v.css';
import '../../css/u/u1z82abdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uj62hqjrt"/><path class="gkdi141ng"/><path class="t5el3qflq"/><path class="qkvcyge6v"/><path class="u1z82abdu"/></g>`,
		"fallback": "biskit:tornado",
	});
}

export default Component;
