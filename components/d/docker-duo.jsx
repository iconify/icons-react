import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a0z7gglbg.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j2slopd2e.css';
import '../../css/y/yngx9jb9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a0z7gglbg secondary"/><g class="dt0cm9dhy primary"><path class="j2slopd2e"/><path class="yngx9jb9g"/></g>`,
		"fallback": "iconaut:docker-duo",
	});
}

export default Component;
