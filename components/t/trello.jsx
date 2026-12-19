import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/finqymbdi.css';
import '../../css/f/fio4l_2kh.css';
import '../../css/g/gtanvbbht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="finqymbdi"/><path class="fio4l_2kh"/><path class="gtanvbbht"/></g>`,
		"fallback": "fmicon:trello",
	});
}

export default Component;
