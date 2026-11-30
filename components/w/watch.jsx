import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h1jvk4t0t.css';
import '../../css/r/rmwt3ac0b.css';
import '../../css/p/pfuo6xbvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h1jvk4t0t"/><path class="rmwt3ac0b"/><path class="pfuo6xbvz"/></g>`,
		"fallback": "kubai-line:watch",
	});
}

export default Component;
