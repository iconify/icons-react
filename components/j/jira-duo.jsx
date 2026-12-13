import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y07zvk8cx.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gndi4-bnc.css';
import '../../css/i/i4otppbpm.css';
import '../../css/h/h1-5bjczp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary y07zvk8cx"/><g class="dt0cm9dhy primary"><path class="gndi4-bnc"/><path class="i4otppbpm"/><path class="h1-5bjczp"/></g>`,
		"fallback": "iconaut:jira-duo",
	});
}

export default Component;
