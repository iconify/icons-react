import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/qjsnuhfjd.css';
import '../../css/a/ar5lf49ok.css';
import '../../css/q/q7u090hdo.css';
import '../../css/c/cybvmntuv.css';
import '../../css/r/r7y7opbuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="qjsnuhfjd wm-shadow"/><path class="ar5lf49ok wm-shadow"/><path class="q7u090hdo"/><path class="cybvmntuv"/><path class="r7y7opbuh wm-s"/></g>`,
		"fallback": "withicons-brutal:spray-can",
	});
}

export default Component;
