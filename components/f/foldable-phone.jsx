import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z479z2bpl.css';
import '../../css/v/vlbiucb4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z479z2bpl"/><circle class="vlbiucb4o"/></g>`,
		"fallback": "nodo:foldable-phone",
	});
}

export default Component;
