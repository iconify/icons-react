import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ckra2k-gg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ckra2k-gg"/>`,
		"fallback": "qingicon:clipboard-list",
	});
}

export default Component;
