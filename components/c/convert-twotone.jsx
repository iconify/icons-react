import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y--uqlblo.css';
import '../../css/k/k6xinjbft.css';
import '../../css/i/it71cacow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y--uqlblo"/><path class="k6xinjbft"/><path class="it71cacow"/></g>`,
		"fallback": "fmicon:convert-twotone",
	});
}

export default Component;
