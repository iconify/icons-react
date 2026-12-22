import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wj6e-unvw.css';
import '../../css/r/rxb38tbox.css';
import '../../css/n/nicinacgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><rect class="wj6e-unvw"/><path class="rxb38tbox"/><rect class="nicinacgu"/></g>`,
		"fallback": "struq:mobile",
	});
}

export default Component;
