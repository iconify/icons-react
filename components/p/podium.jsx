import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yijo6hlap.css';
import '../../css/e/elhrsdzvf.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yijo6hlap"/><path class="elhrsdzvf"/></g>`,
		"fallback": "kubai-duotone:podium",
	});
}

export default Component;
