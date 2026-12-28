import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/ma8j-bczz.css';
import '../../css/f/f8yvg6fch.css';
import '../../css/w/w1a9skbdu.css';
import '../../css/i/i0fdy0bcp.css';
import '../../css/t/t1sx-abjs.css';
import '../../css/g/gz9t6bcgg.css';
import '../../css/a/a517neb4n.css';
import '../../css/k/kbuc3jwtr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ma8j-bczz"/><path class="f8yvg6fch"/><path class="w1a9skbdu"/><path class="i0fdy0bcp"/><g transform="translate(-135 -6.5)scale(1.02539)" class="t1sx-abjs"><circle class="gz9t6bcgg"/><circle class="a517neb4n"/><path class="kbuc3jwtr"/></g>`,
		"fallback": "flag:eh-1x1",
	});
}

export default Component;
