import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/egtd3gb6g.css';
import '../../css/n/nwoaauozl.css';
import '../../css/p/p9wc_ybid.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="egtd3gb6g"/><path class="nwoaauozl"/><path class="p9wc_ybid"/>`,
		"fallback": "pikaicons:crypto-currency-solana-solid",
	});
}

export default Component;
