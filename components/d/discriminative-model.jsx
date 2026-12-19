import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hibzm_x4w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hibzm_x4w"/>`,
		"fallback": "qingicon:discriminative-model",
	});
}

export default Component;
