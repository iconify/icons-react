import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ew4tzqbaj.css';
import '../../css/u/us1ykq8yf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ew4tzqbaj"/><path class="us1ykq8yf"/></g>`,
		"fallback": "fmicon:verify",
	});
}

export default Component;
