import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nfwmfobcg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nfwmfobcg"/>`,
		"fallback": "qingicon:layout-2-columns-3-rows",
	});
}

export default Component;
