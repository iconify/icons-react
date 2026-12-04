import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/adovspbal.css';
import '../../css/b/bc379ebwa.css';
import '../../css/x/xgbft6b0a.css';

const viewBox = {"width":1000.04,"height":209.153};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="adovspbal"><path class="bc379ebwa"/><path class="xgbft6b0a"/></g>`,
		"fallback": "thesvg-color:canon",
	});
}

export default Component;
