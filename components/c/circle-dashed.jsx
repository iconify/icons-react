import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a2sj_hbft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a2sj_hbft"/>`,
		"fallback": "kubai-line:circle-dashed",
	});
}

export default Component;
