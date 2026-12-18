import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/itgx46bso.css';
import '../../css/t/tgbpk-qjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="itgx46bso"/><path class="tgbpk-qjr"/>`,
		"fallback": "pikaicons:log-in-right-contrast",
	});
}

export default Component;
