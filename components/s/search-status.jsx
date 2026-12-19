import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iaras6but.css';
import '../../css/a/afhjqfces.css';
import '../../css/n/nia64bbvq.css';
import '../../css/h/hewjrdbvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iaras6but"/><path class="afhjqfces"/><path class="nia64bbvq"/><path class="hewjrdbvy"/></g>`,
		"fallback": "fmicon:search-status",
	});
}

export default Component;
