import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y56fcx7dh.css';
import '../../css/t/tsx7qkbqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y56fcx7dh"/><line x1="8.5" x2="8.5" y1="14" y2="19.5"/><path class="tsx7qkbqo"/><line x1="12.95" x2="19.55" y1="15" y2="15"/></g>`,
		"fallback": "nodo:text-case",
	});
}

export default Component;
