import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l-agvpbid.css';
import '../../css/g/g0upyabvo.css';
import '../../css/s/swtbzgn-s.css';
import '../../css/r/ra42robnu.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l-agvpbid"/><path class="g0upyabvo"/><path class="swtbzgn-s"/><path class="ra42robnu"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:sliders-ai",
	});
}

export default Component;
