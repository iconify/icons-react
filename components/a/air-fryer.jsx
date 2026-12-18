import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/janmvuicj.css';
import '../../css/m/mho2msfkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="janmvuicj"/><line x1="4" x2="20" y1="13" y2="13"/><line x1="10" x2="14" y1="17" y2="17"/><path class="mho2msfkm"/></g>`,
		"fallback": "nodo:air-fryer",
	});
}

export default Component;
