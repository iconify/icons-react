import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pr4w-geub.css';
import '../../css/a/almvbjbqs.css';
import '../../css/x/xrx04qrst.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pr4w-geub"/><path class="almvbjbqs"/><path class="xrx04qrst"/></g>`,
		"fallback": "kubai-line:canoe",
	});
}

export default Component;
