import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jj7j3cbpd.css';
import '../../css/e/eeqnzw1ma.css';
import '../../css/r/rzc8k_bso.css';
import '../../css/z/zndekxj-p.css';
import '../../css/l/lcszl8dvm.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jj7j3cbpd"/><path class="eeqnzw1ma"/><path class="rzc8k_bso"/><path class="zndekxj-p"/><path class="lcszl8dvm"/>`,
		"fallback": "devicon:kdenlive-wordmark",
	});
}

export default Component;
