import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zpasgm9uh.css';
import '../../css/s/sc1ug66ju.css';
import '../../css/x/xf0pbacex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zpasgm9uh"/><path class="sc1ug66ju"/><path class="xf0pbacex"/></g>`,
		"fallback": "kubai-line:hand-tap",
	});
}

export default Component;
