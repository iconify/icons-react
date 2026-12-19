import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kpecp7b3s.css';
import '../../css/v/v7te26qbu.css';
import '../../css/f/f1_za2bem.css';
import '../../css/w/w3x_sebja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kpecp7b3s"/><path class="v7te26qbu"/><path class="f1_za2bem"/><path class="w3x_sebja"/></g>`,
		"fallback": "fmicon:mirroring-screen",
	});
}

export default Component;
