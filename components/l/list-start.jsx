import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hvh9offyu.css';
import '../../css/e/ehkx5qs3w.css';
import '../../css/u/ud12qnbuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="hvh9offyu wm-k"/><path class="ehkx5qs3w wm-a"/><path class="ud12qnbuj wm-deco"/></g>`,
		"fallback": "withicons-kawaii:list-start",
	});
}

export default Component;
