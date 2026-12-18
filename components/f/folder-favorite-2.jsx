import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/to-5kdesz.css';
import '../../css/i/i93bft00p.css';
import '../../css/n/n9109nbyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="to-5kdesz"><path class="i93bft00p"/><path class="n9109nbyf"/></g>`,
		"fallback": "biskit:folder-favorite-2",
	});
}

export default Component;
