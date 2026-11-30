import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gvkrzeb2o.css';
import '../../css/f/f7iu8ftny.css';
import '../../css/h/hisslq0en.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gvkrzeb2o"/><path class="f7iu8ftny"/><path class="hisslq0en"/></g>`,
		"fallback": "kubai-line:banknotes",
	});
}

export default Component;
