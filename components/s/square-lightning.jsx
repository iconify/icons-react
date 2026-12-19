import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tq1kl3o3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tq1kl3o3j"/>`,
		"fallback": "qingicon:square-lightning",
	});
}

export default Component;
