import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/oy6ynab7y.css';
import '../../css/n/nrxxtacxj.css';
import '../../css/b/b21vr9tom.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="oy6ynab7y"/><path class="nrxxtacxj"/><path class="b21vr9tom"/></g>`,
		"fallback": "matita:asterisk",
	});
}

export default Component;
