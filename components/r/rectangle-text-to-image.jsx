import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mp_oadc8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mp_oadc8w"/>`,
		"fallback": "qingicon:rectangle-text-to-image",
	});
}

export default Component;
