import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r9kpd9bpg.css';
import '../../css/x/xexm4xb3x.css';

const viewBox = {"width":1024,"height":1024};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<circle class="r9kpd9bpg"/><path class="xexm4xb3x"/>`,
		"fallback": "thesvg-color:amazon-icon",
	});
}

export default Component;
