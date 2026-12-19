import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/togecyd6e.css';
import '../../css/e/evd_udn_h.css';
import '../../css/b/bz_gadczn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="togecyd6e"/><path class="evd_udn_h"/><path class="bz_gadczn"/></g>`,
		"fallback": "fmicon:timer-2",
	});
}

export default Component;
