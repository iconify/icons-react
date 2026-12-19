import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tj_5j0b4y.css';
import '../../css/v/vvpn8wb1p.css';
import '../../css/v/vwmvqcc-e.css';
import '../../css/o/o90qhcbbt.css';
import '../../css/n/nh7d71qzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tj_5j0b4y"/><path class="vvpn8wb1p"/><path class="vwmvqcc-e"/><path class="o90qhcbbt"/><path class="nh7d71qzf"/></g>`,
		"fallback": "fmicon:magicpen",
	});
}

export default Component;
