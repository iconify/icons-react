import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/esk_9fbkp.css';
import '../../css/m/meeo42bju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="esk_9fbkp"/><path class="meeo42bju"/>`,
		"fallback": "pikaicons:crypto-currency-solana-contrast",
	});
}

export default Component;
