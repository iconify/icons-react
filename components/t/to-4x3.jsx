import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n53hu8xtg.css';
import '../../css/n/nrkagxb7z.css';
import '../../css/b/bj3he-b2g.css';
import '../../css/k/kc48zwf1d.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n53hu8xtg"/><path class="nrkagxb7z"/><path class="bj3he-b2g"/><path class="kc48zwf1d"/>`,
		"fallback": "flag:to-4x3",
	});
}

export default Component;
