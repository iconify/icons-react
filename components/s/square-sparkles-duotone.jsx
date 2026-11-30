import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xz8mwwu3b.css';
import '../../css/j/jyv91lblq.css';
import '../../css/u/udmcnufuc.css';
import '../../css/m/ms6j1db3d.css';
import '../../css/u/ujdbzbgls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xz8mwwu3b"/><path class="jyv91lblq"/><path class="udmcnufuc"/><path class="jyv91lblq"/><path class="ms6j1db3d"/><path class="ujdbzbgls"/></g>`,
		"fallback": "kineticons:square-sparkles-duotone",
	});
}

export default Component;
