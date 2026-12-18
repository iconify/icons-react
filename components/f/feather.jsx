import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qxtyzpbqh.css';
import '../../css/j/jjecdehkd.css';
import '../../css/r/rg526_beb.css';
import '../../css/x/xewmgdc6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qxtyzpbqh"/><path class="jjecdehkd"/><path class="rg526_beb"/><path class="xewmgdc6j"/></g>`,
		"fallback": "kubai-line:feather",
	});
}

export default Component;
