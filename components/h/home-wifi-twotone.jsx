import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bt67h6bxf.css';
import '../../css/l/lgraqr1io.css';
import '../../css/l/ll8jd8bow.css';
import '../../css/l/l22d4t8qe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bt67h6bxf"/><path class="lgraqr1io"/><path class="ll8jd8bow"/><path class="l22d4t8qe"/></g>`,
		"fallback": "fmicon:home-wifi-twotone",
	});
}

export default Component;
