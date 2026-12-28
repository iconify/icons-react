import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nu6zneb7a.css';
import '../../css/n/nu8d7f9jk.css';
import '../../css/q/qot1bivpe.css';
import '../../css/f/f1z_dbc7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nu6zneb7a"/><path class="nu8d7f9jk"/><path class="qot1bivpe"/><path class="f1z_dbc7e"/></g>`,
		"fallback": "kubai-line:layout-masonry",
	});
}

export default Component;
