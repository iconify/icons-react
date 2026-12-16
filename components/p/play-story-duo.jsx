import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/joxc28x4e.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mh7uisbqy.css';
import '../../css/a/aazgmfb5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="joxc28x4e secondary"/><g class="dt0cm9dhy primary"><path class="mh7uisbqy"/><path class="aazgmfb5j"/></g>`,
		"fallback": "iconaut:play-story-duo",
	});
}

export default Component;
