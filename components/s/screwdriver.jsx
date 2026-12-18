import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/shn5xo4im.css';
import '../../css/f/fuot-hbot.css';
import '../../css/q/qk4s1-bgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="shn5xo4im"/><path class="fuot-hbot"/><path class="qk4s1-bgy"/></g>`,
		"fallback": "kubai-line:screwdriver",
	});
}

export default Component;
