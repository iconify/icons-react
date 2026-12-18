import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vq6-qmvkr.css';
import '../../css/b/brrj06l9k.css';
import '../../css/c/cq6k9mfjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="vq6-qmvkr"/><path class="brrj06l9k"/><circle class="cq6k9mfjt"/></g>`,
		"fallback": "nodo:prosthetic-arm",
	});
}

export default Component;
