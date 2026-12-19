import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kcxk_4e2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kcxk_4e2h"/>`,
		"fallback": "qingicon:circle-dashed-lock",
	});
}

export default Component;
