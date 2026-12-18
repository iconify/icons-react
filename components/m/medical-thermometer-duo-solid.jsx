import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u6yu1gbby.css';
import '../../css/r/r24s71b5t.css';
import '../../css/r/r7bi4zbei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u6yu1gbby"/><path class="r24s71b5t"/><path class="r7bi4zbei"/>`,
		"fallback": "pikaicons:medical-thermometer-duo-solid",
	});
}

export default Component;
