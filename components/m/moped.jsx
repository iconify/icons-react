import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gwng6xb1l.css';
import '../../css/n/nu79i9qwo.css';
import '../../css/y/yiht9lwij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gwng6xb1l"/><path class="nu79i9qwo"/><path class="yiht9lwij"/></g>`,
		"fallback": "vadivam:moped",
	});
}

export default Component;
