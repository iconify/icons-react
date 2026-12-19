import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cnd_lbcwi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cnd_lbcwi"/>`,
		"fallback": "qingicon:circle-chevron-up-right-down-left",
	});
}

export default Component;
