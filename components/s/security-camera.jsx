import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ln_fvllqs.css';
import '../../css/e/ehit5ybia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ln_fvllqs"/><path class="ehit5ybia"/><line x1="20.5" x2="20.5" y1="12.5" y2="19.5"/></g>`,
		"fallback": "nodo:security-camera",
	});
}

export default Component;
