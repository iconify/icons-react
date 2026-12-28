import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m1be_5t2l.css';
import '../../css/s/sb6mvwbeu.css';
import '../../css/c/cywk83mth.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m1be_5t2l"/><path class="sb6mvwbeu"/><path class="cywk83mth"/>`,
		"fallback": "flag:cz-1x1",
	});
}

export default Component;
