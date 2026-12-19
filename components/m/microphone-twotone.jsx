import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvw1a-bho.css';
import '../../css/u/uk2yerbzl.css';
import '../../css/u/u1pb0e51y.css';
import '../../css/d/d47-yjhba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bvw1a-bho"/><path class="uk2yerbzl"/><path class="u1pb0e51y"/><path class="d47-yjhba"/></g>`,
		"fallback": "fmicon:microphone-twotone",
	});
}

export default Component;
