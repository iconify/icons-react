import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nwpak7bpf.css';
import '../../css/d/duwxcdcsk.css';
import '../../css/c/cj8fn-1ju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nwpak7bpf"/><path class="duwxcdcsk"/><path class="cj8fn-1ju"/></g>`,
		"fallback": "fmicon:shopping-bag-twotone",
	});
}

export default Component;
