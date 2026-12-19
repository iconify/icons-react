import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gudpocc_g.css';
import '../../css/s/s7v2_-bzu.css';
import '../../css/n/nirxybcwh.css';
import '../../css/l/l4k-0zbce.css';
import '../../css/d/d2ct2m38i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gudpocc_g"/><path class="s7v2_-bzu"/><path class="nirxybcwh"/><path class="l4k-0zbce"/><path class="d2ct2m38i"/></g>`,
		"fallback": "fmicon:glass-essetional-twotone",
	});
}

export default Component;
