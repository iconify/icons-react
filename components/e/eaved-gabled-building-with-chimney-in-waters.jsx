import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oz07bp22l.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oz07bp22l"/>`,
		"fallback": "pinhead:eaved-gabled-building-with-chimney-in-waters",
	});
}

export default Component;
