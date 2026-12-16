import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nj0sqybit.css';
import '../../css/f/f8jduhb-m.css';
import '../../css/u/uva4xacix.css';
import '../../css/f/fj89edb9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="nj0sqybit wm-k"/><path class="f8jduhb-m wm-shadow"/><path class="uva4xacix wm-k"/><path class="fj89edb9y wm-a"/></g>`,
		"fallback": "withicons:regex-engrave",
	});
}

export default Component;
