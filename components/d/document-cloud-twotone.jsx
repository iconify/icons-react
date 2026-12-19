import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1mogcx4h.css';
import '../../css/e/ettzxw6bj.css';
import '../../css/n/noyz8j3kg.css';
import '../../css/f/ffchvxtau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u1mogcx4h"/><path class="ettzxw6bj"/><path class="noyz8j3kg"/><path class="ffchvxtau"/></g>`,
		"fallback": "fmicon:document-cloud-twotone",
	});
}

export default Component;
