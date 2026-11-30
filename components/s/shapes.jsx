import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lhnpmgb_l.css';
import '../../css/s/s1uth4iip.css';
import '../../css/x/xy4nyy06v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lhnpmgb_l"/><path class="s1uth4iip"/><path class="xy4nyy06v"/></g>`,
		"fallback": "kubai-line:shapes",
	});
}

export default Component;
