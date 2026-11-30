import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vei9eofyv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vei9eofyv"/>`,
		"fallback": "kineticons:bulma-logo",
	});
}

export default Component;
