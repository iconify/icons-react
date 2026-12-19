import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kcq_u8l2b.css';
import '../../css/m/m8w2owb8h.css';
import '../../css/c/cubpl5m_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kcq_u8l2b"/><path class="m8w2owb8h"/><path class="cubpl5m_h"/></g>`,
		"fallback": "fmicon:security-time-broken",
	});
}

export default Component;
