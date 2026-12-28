import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mo6kqw8qr.css';
import '../../css/b/bizvep4js.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mo6kqw8qr"/><path class="bizvep4js"/></g>`,
		"fallback": "vadivam:database-search",
	});
}

export default Component;
