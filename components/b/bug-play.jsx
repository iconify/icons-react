import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cowrm8wgw.css';
import '../../css/x/xx3vf0bbd.css';
import '../../css/m/muczvvb9i.css';
import '../../css/q/qpm55oe7v.css';
import '../../css/d/dc04fciaj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cowrm8wgw"/><path class="xx3vf0bbd"/><path class="muczvvb9i"/><path class="qpm55oe7v"/><path class="dc04fciaj"/></g>`,
		"fallback": "kubai-line:bug-play",
	});
}

export default Component;
