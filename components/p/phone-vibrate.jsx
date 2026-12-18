import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q4fai2bdi.css';
import '../../css/v/v0-tkrb9g.css';
import '../../css/u/utx85bcrr.css';
import '../../css/l/lu6i6tydz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q4fai2bdi"/><path class="v0-tkrb9g"/><path class="utx85bcrr"/><path class="lu6i6tydz"/></g>`,
		"fallback": "kubai-line:phone-vibrate",
	});
}

export default Component;
