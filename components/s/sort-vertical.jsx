import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m51usnbwy.css';
import '../../css/p/pyhmcac5a.css';
import '../../css/e/e5c-2e9jc.css';
import '../../css/m/mu6ocrb6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m51usnbwy"/><path class="pyhmcac5a"/><path class="e5c-2e9jc"/><path class="mu6ocrb6i"/></g>`,
		"fallback": "biskit:sort-vertical",
	});
}

export default Component;
