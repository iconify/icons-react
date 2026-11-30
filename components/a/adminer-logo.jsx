import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zcaijm4nx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zcaijm4nx"/>`,
		"fallback": "kineticons:adminer-logo",
	});
}

export default Component;
