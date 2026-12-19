import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nporhcc9l.css';
import '../../css/q/q7y886big.css';
import '../../css/v/v5512os1p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nporhcc9l"/><path class="q7y886big"/><path class="v5512os1p"/></g>`,
		"fallback": "fmicon:shield-cross",
	});
}

export default Component;
