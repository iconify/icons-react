import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/npzmuzeuy.css';
import '../../css/x/xgzol_oxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="npzmuzeuy"/><path class="xgzol_oxo"/>`,
		"fallback": "pikaicons:lightning-thunder-electric-on-contrast",
	});
}

export default Component;
