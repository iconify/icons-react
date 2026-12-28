import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wksup-1_p.css';
import '../../css/c/c5w9cl8_m.css';
import '../../css/s/snf147bkp.css';
import '../../css/a/azmd03bcw.css';
import '../../css/r/ray1eqb8c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wksup-1_p"/><path class="c5w9cl8_m"/><path class="snf147bkp"/><path class="azmd03bcw"/><path class="ray1eqb8c"/>`,
		"fallback": "flag:es-pv-1x1",
	});
}

export default Component;
