import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nwpak7bpf.css';
import '../../css/d/dajofjblj.css';
import '../../css/h/h0w4qobqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nwpak7bpf"/><path class="dajofjblj"/><path class="h0w4qobqv"/></g>`,
		"fallback": "fmicon:shopping-bag",
	});
}

export default Component;
