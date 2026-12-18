import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/ddybnvz5q.css';
import '../../css/k/k7eiyqlto.css';
import '../../css/g/g4xhydbgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ddybnvz5q"/><path class="k7eiyqlto"/><path class="g4xhydbgt"/></g>`,
		"fallback": "biskit:message-minimal-edit",
	});
}

export default Component;
