import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fjpy42oer.css';
import '../../css/g/gehcqdxwu.css';
import '../../css/k/k4wspabnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fjpy42oer"/><path class="gehcqdxwu"/><rect class="k4wspabnl"/></g>`,
		"fallback": "nodo:sandwich",
	});
}

export default Component;
