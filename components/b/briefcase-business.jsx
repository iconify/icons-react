import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nl329xbnb.css';
import '../../css/w/wpm7etbjt.css';
import '../../css/p/phc8137po.css';
import '../../css/a/ar4uzraji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nl329xbnb"/><path class="wpm7etbjt"/><path class="phc8137po"/><path class="ar4uzraji"/></g>`,
		"fallback": "kubai-line:briefcase-business",
	});
}

export default Component;
