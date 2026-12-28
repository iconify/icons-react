import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h-ns4f5kw.css';
import '../../css/u/uk8rqdbpw.css';
import '../../css/r/rdlelinoj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h-ns4f5kw"/><path class="uk8rqdbpw"/><path class="rdlelinoj"/></g>`,
		"fallback": "vadivam:certificate",
	});
}

export default Component;
