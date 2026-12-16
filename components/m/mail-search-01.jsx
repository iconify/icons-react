import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/q/qoiw5mb4k.css';
import '../../css/q/qodfywy8p.css';
import '../../css/i/iqnfnmfdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="qoiw5mb4k"/><path class="qodfywy8p"/><path class="iqnfnmfdo"/></g>`,
		"fallback": "hugeicons:mail-search-01",
	});
}

export default Component;
