import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hxvy9bccs.css';
import '../../css/r/r_imxtptd.css';
import '../../css/v/vx95cdixa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hxvy9bccs"/><path class="r_imxtptd"/><path class="vx95cdixa"/></g>`,
		"fallback": "kubai-line:layers",
	});
}

export default Component;
