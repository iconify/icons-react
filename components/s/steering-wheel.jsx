import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/efyxaubph.css';
import '../../css/f/fg4amlmzp.css';
import '../../css/q/qosvwmevn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGg8q25cdc" clipPathUnits="userSpaceOnUse"><path class="efyxaubph"/></clipPath></defs><path class="fg4amlmzp"/><g clip-path="url(#SVGg8q25cdc)"><path class="qosvwmevn"/></g></g>`,
		"fallback": "kubai-duotone:steering-wheel",
	});
}

export default Component;
