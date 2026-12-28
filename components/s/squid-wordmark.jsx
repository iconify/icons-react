import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nz9fu-upv.css';
import '../../css/g/git8t1byc.css';
import '../../css/m/memt187ms.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nz9fu-upv"/><path class="git8t1byc"/><path class="memt187ms"/>`,
		"fallback": "devicon:squid-wordmark",
	});
}

export default Component;
