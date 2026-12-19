import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ecc5_tbrx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ecc5_tbrx"/>`,
		"fallback": "qingicon:distillation",
	});
}

export default Component;
