import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/enva8j16b.css';
import '../../css/k/k412g5plh.css';
import '../../css/e/ei8-n8ngw.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="enva8j16b"/><path class="k412g5plh"/><path class="ei8-n8ngw"/>`,
		"fallback": "selfhst:duplicacy-exporter-dark",
	});
}

export default Component;
