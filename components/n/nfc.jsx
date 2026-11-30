import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s-yi_o3no.css';
import '../../css/b/bj6lombyu.css';
import '../../css/r/r179vib8b.css';
import '../../css/y/y7uu6kd7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s-yi_o3no"/><path class="bj6lombyu"/><path class="r179vib8b"/><path class="y7uu6kd7l"/></g>`,
		"fallback": "kubai-line:nfc",
	});
}

export default Component;
