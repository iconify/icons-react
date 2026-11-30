import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/ufigzwndf.css';
import '../../css/m/mqggn7bmf.css';
import '../../css/l/lsuq5t2kh.css';
import '../../css/z/zej_iubhw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ufigzwndf"/><path class="mqggn7bmf"/><path class="lsuq5t2kh"/><path class="zej_iubhw"/></g>`,
		"fallback": "kubai-line:rectangle-ellipsis",
	});
}

export default Component;
