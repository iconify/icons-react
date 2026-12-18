import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uru0ifjob.css';
import '../../css/c/cwvmddbru.css';
import '../../css/e/etsai4vnm.css';
import '../../css/p/pbtjjsa6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uru0ifjob"/><circle class="cwvmddbru"/><circle class="etsai4vnm"/><path class="pbtjjsa6d"/></g>`,
		"fallback": "nodo:sticker-plus",
	});
}

export default Component;
