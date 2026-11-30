import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wu4453b5n.css';
import '../../css/j/jt8052e0j.css';
import '../../css/h/hmyxw1f7w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wu4453b5n"/><path class="jt8052e0j"/><path class="hmyxw1f7w"/></g>`,
		"fallback": "kubai-line:charger",
	});
}

export default Component;
