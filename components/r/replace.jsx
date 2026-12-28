import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m9_6vibza.css';
import '../../css/x/x6uo8bbvu.css';
import '../../css/i/i7iid5wrn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m9_6vibza"/><path class="x6uo8bbvu"/><path class="i7iid5wrn"/></g>`,
		"fallback": "kubai-line:replace",
	});
}

export default Component;
