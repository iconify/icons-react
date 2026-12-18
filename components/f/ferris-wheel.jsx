import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lreo8zb0a.css';
import '../../css/e/eh8jiw0sa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lreo8zb0a"/><path class="eh8jiw0sa"/></g>`,
		"fallback": "biskit:ferris-wheel",
	});
}

export default Component;
